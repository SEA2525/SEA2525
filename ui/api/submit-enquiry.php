<?php
/**
 * S.E.A Public Lead & Enquiry Submission API
 * Handles: Contact Form, 1-on-1 Diagnostic Booking, and Free Level Test Completions.
 */

declare(strict_types=1);

require_once __DIR__ . '/config.php';

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sea_json_response(['ok' => false, 'error' => 'Method not allowed'], 405);
}

$input = sea_read_json_input();

$typeRaw = trim((string)($input['source_type'] ?? 'contact'));
$allowedTypes = ['contact', 'diagnostic', 'level_test'];
$sourceType = in_array($typeRaw, $allowedTypes, true) ? $typeRaw : 'contact';

$fullName    = mb_substr(trim((string)($input['full_name'] ?? '')), 0, 150);
$contactInfo = mb_substr(trim((string)($input['contact_info'] ?? '')), 0, 160);
$ageGrade    = mb_substr(trim((string)($input['age_grade'] ?? '')), 0, 80);
$focusArea   = mb_substr(trim((string)($input['focus_area'] ?? '')), 0, 150);
$message     = mb_substr(trim((string)($input['message'] ?? '')), 0, 3000);

if ($fullName === '' || $contactInfo === '') {
    sea_json_response(['ok' => false, 'error' => 'Name and contact details are required.'], 422);
}

if (!sea_is_configured()) {
    // Graceful acknowledgment before DB setup is completed on hosting
    sea_json_response(['ok' => true, 'saved' => false, 'note' => 'Database setup pending']);
}

try {
    $pdo = sea_get_pdo();
    sea_ensure_schema($pdo);

    $ip = $_SERVER['HTTP_X_FORWARDED_FOR'] ?? $_SERVER['REMOTE_ADDR'] ?? '';
    $ip = mb_substr(trim(explode(',', (string)$ip)[0]), 0, 64);

    $stmt = $pdo->prepare(
        "INSERT INTO `sea_enquiries`
         (`source_type`, `full_name`, `contact_info`, `age_grade`, `focus_area`, `message`, `ip_address`)
         VALUES (?, ?, ?, ?, ?, ?, ?)"
    );
    $stmt->execute([
        $sourceType,
        $fullName,
        $contactInfo,
        $ageGrade !== '' ? $ageGrade : null,
        $focusArea !== '' ? $focusArea : null,
        $message !== '' ? $message : null,
        $ip !== '' ? $ip : null,
    ]);
    $insertId = (int)$pdo->lastInsertId();

    // Optional email alert via cPanel PHP mail()
    $settingsStmt = $pdo->query("SELECT `setting_key`, `setting_value` FROM `sea_settings` WHERE `setting_key` IN ('academy_email','email_alerts')");
    $settings = [];
    foreach ($settingsStmt->fetchAll() as $row) {
        $settings[$row['setting_key']] = $row['setting_value'];
    }

    if (($settings['email_alerts'] ?? '1') === '1' && !empty($settings['academy_email'])) {
        $to = $settings['academy_email'];
        $label = $sourceType === 'diagnostic' ? 'Diagnostic Booking'
               : ($sourceType === 'level_test' ? 'Level Test Result' : 'Contact Enquiry');
        $subject = "=?UTF-8?B?" . base64_encode("New S.E.A {$label}: {$fullName}") . "?=";
        $body = "New enquiry received on Sea Global Academy website:\n\n"
              . "Type: {$label}\n"
              . "Name: {$fullName}\n"
              . "Contact: {$contactInfo}\n"
              . ($ageGrade !== '' ? "Age / Grade: {$ageGrade}\n" : '')
              . ($focusArea !== '' ? "Focus / Tier: {$focusArea}\n" : '')
              . ($message !== '' ? "Message:\n{$message}\n" : '')
              . "\nManage in Admin Dashboard: https://" . ($_SERVER['HTTP_HOST'] ?? 'seaglobalenglish.com') . "/admin\n";
        $headers = "From: S.E.A Website <noreply@" . ($_SERVER['HTTP_HOST'] ?? 'seaglobalenglish.com') . ">\r\n"
                 . "Content-Type: text/plain; charset=UTF-8\r\n";
        @mail($to, $subject, $body, $headers);
    }

    sea_json_response(['ok' => true, 'saved' => true, 'id' => $insertId]);
} catch (Throwable $e) {
    sea_json_response(['ok' => false, 'error' => 'Could not save enquiry.'], 500);
}
