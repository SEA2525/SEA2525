<?php
/**
 * S.E.A Public Content & Settings API
 * Supplies updated social links, contact info, and admin-added testimonials to index.html.
 */

declare(strict_types=1);

require_once __DIR__ . '/config.php';

if (!sea_is_configured()) {
    sea_json_response(['ok' => true, 'configured' => false, 'settings' => [], 'testimonials' => []]);
}

try {
    $pdo = sea_get_pdo();
    sea_ensure_schema($pdo);

    $settingsRows = $pdo->query("SELECT `setting_key`, `setting_value` FROM `sea_settings` WHERE `setting_key` IN ('academy_email','academy_phone','whatsapp_num','academy_addr','instagram_url','youtube_url')")->fetchAll();
    $settings = [];
    foreach ($settingsRows as $r) {
        $settings[$r['setting_key']] = $r['setting_value'];
    }

    $testimonials = $pdo->query("SELECT `id`, `author_name`, `author_role`, `quote_text`, `rating` FROM `sea_testimonials` WHERE `is_active` = 1 ORDER BY `created_at` DESC")->fetchAll();

    sea_json_response([
        'ok'           => true,
        'configured'   => true,
        'settings'     => $settings,
        'testimonials' => $testimonials,
    ]);
} catch (Throwable $e) {
    sea_json_response(['ok' => false, 'settings' => [], 'testimonials' => []], 200);
}
