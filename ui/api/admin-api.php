<?php
/**
 * S.E.A Admin Panel REST API
 * Covers: First-run Setup Wizard, Auth, Stats, Enquiries CRM, CSV Export, Testimonials & Settings.
 */

declare(strict_types=1);

require_once __DIR__ . '/auth.php';

sea_start_session();

$action = (string)($_GET['action'] ?? '');
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$input  = ($method === 'POST') ? sea_read_json_input() : $_GET;
if ($action === '' && !empty($input['action'])) {
    $action = (string)$input['action'];
}

// ── 1. Public Status & CSRF Endpoint ─────────────────────────────────────────
if ($action === 'boot') {
    $configured = sea_is_configured();
    $loggedIn   = $configured && sea_is_logged_in();
    $adminInfo  = null;
    if ($loggedIn) {
        $adminInfo = [
            'username'  => $_SESSION['sea_admin_user'],
            'full_name' => $_SESSION['sea_admin_name'] ?? 'Admin',
        ];
    }
    sea_json_response([
        'ok'         => true,
        'configured' => $configured,
        'logged_in'  => $loggedIn,
        'admin'      => $adminInfo,
        'csrf'       => sea_get_csrf_token(),
    ]);
}

// ── 2. First-Run cPanel Setup Wizard (Only runs when not yet configured) ─────
if ($action === 'setup' && $method === 'POST') {
    if (sea_is_configured()) {
        sea_json_response(['ok' => false, 'error' => 'Already configured.'], 403);
    }
    if (!sea_verify_csrf($input['csrf'] ?? '')) {
        sea_json_response(['ok' => false, 'error' => 'Invalid security token. Refresh and retry.'], 403);
    }

    $dbHost   = trim((string)($input['db_host'] ?? 'localhost')) ?: 'localhost';
    $dbPort   = trim((string)($input['db_port'] ?? '3306')) ?: '3306';
    $dbName   = trim((string)($input['db_name'] ?? ''));
    $dbUser   = trim((string)($input['db_user'] ?? ''));
    $dbPass   = (string)($input['db_pass'] ?? '');
    $adminUsr = trim((string)($input['admin_user'] ?? 'admin'));
    $adminNm  = trim((string)($input['admin_name'] ?? 'Sathya (Founder)')) ?: 'Academy Admin';
    $adminPwd = (string)($input['admin_pass'] ?? '');

    if ($dbName === '' || $dbUser === '' || $adminUsr === '' || strlen($adminPwd) < 6) {
        sea_json_response(['ok' => false, 'error' => 'Please enter DB name, DB username, admin username, and password (min 6 chars).'], 422);
    }

    try {
        $testCfg = [
            'db_host' => $dbHost,
            'db_port' => $dbPort,
            'db_name' => $dbName,
            'db_user' => $dbUser,
            'db_pass' => $dbPass,
        ];
        $pdo = sea_get_pdo($testCfg);
        sea_ensure_schema($pdo);

        $hash = password_hash($adminPwd, PASSWORD_BCRYPT);
        $stmt = $pdo->prepare(
            "INSERT INTO `sea_admins` (`username`, `full_name`, `password_hash`)
             VALUES (?, ?, ?)
             ON DUPLICATE KEY UPDATE `full_name` = VALUES(`full_name`), `password_hash` = VALUES(`password_hash`)"
        );
        $stmt->execute([$adminUsr, $adminNm, $hash]);

        $export = "<?php\nreturn " . var_export([
            'db_host' => $dbHost,
            'db_port' => $dbPort,
            'db_name' => $dbName,
            'db_user' => $dbUser,
            'db_pass' => $dbPass,
        ], true) . ";\n";

        if (@file_put_contents(SEA_CONFIG_LOCAL_PATH, $export, LOCK_EX) === false) {
            sea_json_response(['ok' => false, 'error' => 'Connected to MySQL, but could not write api/config.local.php (check folder write permissions).'], 500);
        }

        // Auto-login immediately after setup
        $idStmt = $pdo->prepare("SELECT `id`, `username`, `full_name` FROM `sea_admins` WHERE `username` = ? LIMIT 1");
        $idStmt->execute([$adminUsr]);
        $row = $idStmt->fetch();
        session_regenerate_id(true);
        $_SESSION['sea_admin_id']   = (int)$row['id'];
        $_SESSION['sea_admin_user'] = $row['username'];
        $_SESSION['sea_admin_name'] = $row['full_name'];

        sea_json_response(['ok' => true, 'message' => 'Database configured and admin account ready!']);
    } catch (Throwable $e) {
        sea_json_response(['ok' => false, 'error' => 'MySQL Connection Failed: ' . $e->getMessage()], 400);
    }
}

// ── 3. Admin Login / Logout ──────────────────────────────────────────────────
if ($action === 'login' && $method === 'POST') {
    if (!sea_is_configured()) {
        sea_json_response(['ok' => false, 'error' => 'Please complete initial setup first.'], 400);
    }
    if (!sea_verify_csrf($input['csrf'] ?? '')) {
        sea_json_response(['ok' => false, 'error' => 'Invalid CSRF token. Reload page.'], 403);
    }

    $username = trim((string)($input['username'] ?? ''));
    $password = (string)($input['password'] ?? '');

    if ($username === '' || $password === '') {
        sea_json_response(['ok' => false, 'error' => 'Username and password are required.'], 422);
    }

    try {
        $pdo = sea_get_pdo();
        sea_ensure_schema($pdo);
        $stmt = $pdo->prepare("SELECT `id`, `username`, `full_name`, `password_hash` FROM `sea_admins` WHERE `username` = ? LIMIT 1");
        $stmt->execute([$username]);
        $admin = $stmt->fetch();

        if (!$admin || !password_verify($password, $admin['password_hash'])) {
            sea_json_response(['ok' => false, 'error' => 'Invalid username or password.'], 401);
        }

        session_regenerate_id(true);
        $_SESSION['sea_admin_id']   = (int)$admin['id'];
        $_SESSION['sea_admin_user'] = $admin['username'];
        $_SESSION['sea_admin_name'] = $admin['full_name'];

        $pdo->prepare("UPDATE `sea_admins` SET `last_login` = NOW() WHERE `id` = ?")->execute([(int)$admin['id']]);

        sea_json_response([
            'ok'    => true,
            'admin' => [
                'username'  => $admin['username'],
                'full_name' => $admin['full_name'],
            ],
        ]);
    } catch (Throwable $e) {
        sea_json_response(['ok' => false, 'error' => 'Login error: ' . $e->getMessage()], 500);
    }
}

if ($action === 'logout') {
    $_SESSION = [];
    if (ini_get('session.use_cookies')) {
        $params = session_get_cookie_params();
        setcookie(session_name(), '', time() - 42000, $params['path'], $params['domain'], $params['secure'], $params['httponly']);
    }
    session_destroy();
    sea_json_response(['ok' => true]);
}

// ── All endpoints below require authenticated admin session ──────────────────
$admin = sea_require_admin();

if ($method === 'POST' && !sea_verify_csrf($input['csrf'] ?? '')) {
    sea_json_response(['ok' => false, 'error' => 'Session token expired. Please refresh.'], 403);
}

try {
    $pdo = sea_get_pdo();
    sea_ensure_schema($pdo);
} catch (Throwable $e) {
    sea_json_response(['ok' => false, 'error' => 'Database error: ' . $e->getMessage()], 500);
}

// ── 4. Dashboard Overview Stats ──────────────────────────────────────────────
if ($action === 'stats') {
    $totals = $pdo->query(
        "SELECT
            COUNT(*) AS total_all,
            SUM(status = 'new') AS total_new,
            SUM(status = 'contacted') AS total_contacted,
            SUM(status = 'enrolled') AS total_enrolled,
            SUM(source_type = 'contact') AS total_contact,
            SUM(source_type = 'diagnostic') AS total_diagnostic,
            SUM(source_type = 'level_test') AS total_level_test,
            SUM(DATE(created_at) = CURDATE()) AS today_count
         FROM `sea_enquiries`"
    )->fetch();

    // 7-day trend
    $trendStmt = $pdo->query(
        "SELECT DATE(created_at) AS day, COUNT(*) AS cnt
         FROM `sea_enquiries`
         WHERE created_at >= DATE_SUB(CURDATE(), INTERVAL 6 DAY)
         GROUP BY DATE(created_at)
         ORDER BY day ASC"
    );
    $trendMap = [];
    foreach ($trendStmt->fetchAll() as $r) {
        $trendMap[$r['day']] = (int)$r['cnt'];
    }
    $trend = [];
    for ($i = 6; $i >= 0; $i--) {
        $d = date('Y-m-d', strtotime("-{$i} days"));
        $trend[] = [
            'date'  => $d,
            'label' => date('D', strtotime($d)),
            'count' => $trendMap[$d] ?? 0,
        ];
    }

    $recent = $pdo->query(
        "SELECT `id`, `source_type`, `full_name`, `contact_info`, `status`, `created_at`
         FROM `sea_enquiries` ORDER BY `created_at` DESC LIMIT 6"
    )->fetchAll();

    $testimonialsCount = (int)$pdo->query("SELECT COUNT(*) FROM `sea_testimonials` WHERE `is_active` = 1")->fetchColumn();

    sea_json_response([
        'ok'                 => true,
        'totals'             => array_map('intval', $totals ?: []),
        'trend'              => $trend,
        'recent'             => $recent,
        'testimonials_count' => $testimonialsCount,
    ]);
}

// ── 5. Enquiries List, Update, Delete & CSV Export ───────────────────────────
if ($action === 'enquiries') {
    $status = trim((string)($_GET['status'] ?? 'all'));
    $source = trim((string)($_GET['source'] ?? 'all'));
    $search = trim((string)($_GET['q'] ?? ''));

    $where  = [];
    $params = [];

    if ($status !== 'all' && in_array($status, ['new', 'contacted', 'enrolled', 'archived'], true)) {
        $where[]  = '`status` = ?';
        $params[] = $status;
    }
    if ($source !== 'all' && in_array($source, ['contact', 'diagnostic', 'level_test'], true)) {
        $where[]  = '`source_type` = ?';
        $params[] = $source;
    }
    if ($search !== '') {
        $where[]  = '(`full_name` LIKE ? OR `contact_info` LIKE ? OR `message` LIKE ? OR `focus_area` LIKE ?)';
        $like = "%{$search}%";
        array_push($params, $like, $like, $like, $like);
    }

    $sql = "SELECT * FROM `sea_enquiries`";
    if ($where) {
        $sql .= " WHERE " . implode(' AND ', $where);
    }
    $sql .= " ORDER BY `created_at` DESC LIMIT 250";

    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);
    sea_json_response(['ok' => true, 'items' => $stmt->fetchAll()]);
}

if ($action === 'update_enquiry' && $method === 'POST') {
    $id     = (int)($input['id'] ?? 0);
    $status = trim((string)($input['status'] ?? 'new'));
    $notes  = trim((string)($input['admin_notes'] ?? ''));

    if ($id <= 0 || !in_array($status, ['new', 'contacted', 'enrolled', 'archived'], true)) {
        sea_json_response(['ok' => false, 'error' => 'Invalid enquiry update request.'], 422);
    }

    $stmt = $pdo->prepare("UPDATE `sea_enquiries` SET `status` = ?, `admin_notes` = ? WHERE `id` = ?");
    $stmt->execute([$status, $notes !== '' ? $notes : null, $id]);
    sea_json_response(['ok' => true]);
}

if ($action === 'delete_enquiry' && $method === 'POST') {
    $id = (int)($input['id'] ?? 0);
    if ($id <= 0) {
        sea_json_response(['ok' => false, 'error' => 'Invalid ID'], 422);
    }
    $pdo->prepare("DELETE FROM `sea_enquiries` WHERE `id` = ?")->execute([$id]);
    sea_json_response(['ok' => true]);
}

if ($action === 'export_csv') {
    header('Content-Type: text/csv; charset=UTF-8');
    header('Content-Disposition: attachment; filename="sea-enquiries-' . date('Y-m-d') . '.csv"');
    $out = fopen('php://output', 'w');
    fprintf($out, chr(0xEF) . chr(0xBB) . chr(0xBF)); // UTF-8 BOM for Excel
    fputcsv($out, ['ID', 'Type', 'Name', 'Contact / Phone / Email', 'Age / Grade', 'Focus / Level', 'Message', 'Status', 'Admin Notes', 'Submitted At']);
    $rows = $pdo->query("SELECT `id`,`source_type`,`full_name`,`contact_info`,`age_grade`,`focus_area`,`message`,`status`,`admin_notes`,`created_at` FROM `sea_enquiries` ORDER BY `created_at` DESC");
    foreach ($rows as $r) {
        fputcsv($out, array_values($r));
    }
    fclose($out);
    exit;
}

// ── 6. Testimonials Manager ──────────────────────────────────────────────────
if ($action === 'testimonials' && $method === 'GET') {
    $rows = $pdo->query("SELECT * FROM `sea_testimonials` ORDER BY `created_at` DESC")->fetchAll();
    sea_json_response(['ok' => true, 'items' => $rows]);
}

if ($action === 'add_testimonial' && $method === 'POST') {
    $name  = mb_substr(trim((string)($input['author_name'] ?? '')), 0, 120);
    $role  = mb_substr(trim((string)($input['author_role'] ?? '')), 0, 150);
    $quote = mb_substr(trim((string)($input['quote_text'] ?? '')), 0, 1200);
    $rating = max(1, min(5, (int)($input['rating'] ?? 5)));

    if ($name === '' || $quote === '') {
        sea_json_response(['ok' => false, 'error' => 'Author name and review text are required.'], 422);
    }

    $stmt = $pdo->prepare("INSERT INTO `sea_testimonials` (`author_name`, `author_role`, `quote_text`, `rating`) VALUES (?, ?, ?, ?)");
    $stmt->execute([$name, $role !== '' ? $role : 'Parent / Student', $quote, $rating]);
    sea_json_response(['ok' => true, 'id' => (int)$pdo->lastInsertId()]);
}

if ($action === 'toggle_testimonial' && $method === 'POST') {
    $id = (int)($input['id'] ?? 0);
    $active = !empty($input['is_active']) ? 1 : 0;
    $pdo->prepare("UPDATE `sea_testimonials` SET `is_active` = ? WHERE `id` = ?")->execute([$active, $id]);
    sea_json_response(['ok' => true]);
}

if ($action === 'delete_testimonial' && $method === 'POST') {
    $id = (int)($input['id'] ?? 0);
    $pdo->prepare("DELETE FROM `sea_testimonials` WHERE `id` = ?")->execute([$id]);
    sea_json_response(['ok' => true]);
}

// ── 7. Academy Settings & Admin Password Change ──────────────────────────────
if ($action === 'settings' && $method === 'GET') {
    $rows = $pdo->query("SELECT `setting_key`, `setting_value` FROM `sea_settings`")->fetchAll();
    $map  = [];
    foreach ($rows as $r) {
        $map[$r['setting_key']] = $r['setting_value'];
    }
    sea_json_response(['ok' => true, 'settings' => $map]);
}

if ($action === 'save_settings' && $method === 'POST') {
    $allowedKeys = ['academy_email', 'academy_phone', 'whatsapp_num', 'academy_addr', 'instagram_url', 'youtube_url', 'email_alerts'];
    $stmt = $pdo->prepare("INSERT INTO `sea_settings` (`setting_key`, `setting_value`) VALUES (?, ?) ON DUPLICATE KEY UPDATE `setting_value` = VALUES(`setting_value`)");
    foreach ($allowedKeys as $k) {
        if (array_key_exists($k, $input)) {
            $stmt->execute([$k, trim((string)$input[$k])]);
        }
    }
    sea_json_response(['ok' => true, 'message' => 'Academy settings saved!']);
}

if ($action === 'change_password' && $method === 'POST') {
    $current = (string)($input['current_password'] ?? '');
    $newPass = (string)($input['new_password'] ?? '');

    if (strlen($newPass) < 6) {
        sea_json_response(['ok' => false, 'error' => 'New password must be at least 6 characters.'], 422);
    }

    $stmt = $pdo->prepare("SELECT `password_hash` FROM `sea_admins` WHERE `id` = ? LIMIT 1");
    $stmt->execute([$admin['id']]);
    $row = $stmt->fetch();

    if (!$row || !password_verify($current, $row['password_hash'])) {
        sea_json_response(['ok' => false, 'error' => 'Current password is incorrect.'], 401);
    }

    $newHash = password_hash($newPass, PASSWORD_BCRYPT);
    $pdo->prepare("UPDATE `sea_admins` SET `password_hash` = ? WHERE `id` = ?")->execute([$newHash, $admin['id']]);
    sea_json_response(['ok' => true, 'message' => 'Password updated successfully!']);
}

sea_json_response(['ok' => false, 'error' => 'Unknown action'], 404);
