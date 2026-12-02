<?php
/**
 * S.E.A Backend Configuration & Database Connector
 * Loads credentials from config.local.php (created by /admin Setup Wizard or manual edit).
 */

declare(strict_types=1);

define('SEA_CONFIG_LOCAL_PATH', __DIR__ . '/config.local.php');

function sea_is_configured(): bool {
    return file_exists(SEA_CONFIG_LOCAL_PATH);
}

function sea_get_config(): array {
    if (file_exists(SEA_CONFIG_LOCAL_PATH)) {
        $cfg = require SEA_CONFIG_LOCAL_PATH;
        if (is_array($cfg)) {
            return $cfg;
        }
    }
    return [
        'db_host' => 'localhost',
        'db_port' => '3306',
        'db_name' => '',
        'db_user' => '',
        'db_pass' => '',
        'notify_email' => 'seaglobalenglish@gmail.com',
    ];
}

function sea_get_pdo(?array $overrideCfg = null): PDO {
    static $cachedPdo = null;
    if ($cachedPdo instanceof PDO && $overrideCfg === null) {
        return $cachedPdo;
    }

    $cfg = $overrideCfg ?? sea_get_config();
    if (empty($cfg['db_name']) || empty($cfg['db_user'])) {
        throw new RuntimeException('Database not configured yet.');
    }

    $host = $cfg['db_host'] ?? 'localhost';
    $port = $cfg['db_port'] ?? '3306';
    $dsn  = "mysql:host={$host};port={$port};dbname={$cfg['db_name']};charset=utf8mb4";

    $pdo = new PDO($dsn, $cfg['db_user'], $cfg['db_pass'] ?? '', [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES   => false,
    ]);

    if ($overrideCfg === null) {
        $cachedPdo = $pdo;
    }
    return $pdo;
}

function sea_ensure_schema(PDO $pdo): void {
    $sqlStatements = [
        "CREATE TABLE IF NOT EXISTS `sea_admins` (
            `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
            `username` VARCHAR(64) NOT NULL UNIQUE,
            `full_name` VARCHAR(120) NOT NULL DEFAULT 'Academy Admin',
            `password_hash` VARCHAR(255) NOT NULL,
            `last_login` DATETIME NULL,
            `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY (`id`)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci",

        "CREATE TABLE IF NOT EXISTS `sea_enquiries` (
            `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
            `source_type` ENUM('contact','diagnostic','level_test') NOT NULL DEFAULT 'contact',
            `full_name` VARCHAR(150) NOT NULL,
            `contact_info` VARCHAR(160) NOT NULL,
            `age_grade` VARCHAR(80) NULL,
            `focus_area` VARCHAR(150) NULL,
            `message` TEXT NULL,
            `status` ENUM('new','contacted','enrolled','archived') NOT NULL DEFAULT 'new',
            `admin_notes` TEXT NULL,
            `ip_address` VARCHAR(64) NULL,
            `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
            `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            PRIMARY KEY (`id`),
            INDEX `idx_status_created` (`status`, `created_at`),
            INDEX `idx_source` (`source_type`)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci",

        "CREATE TABLE IF NOT EXISTS `sea_testimonials` (
            `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
            `author_name` VARCHAR(120) NOT NULL,
            `author_role` VARCHAR(150) NOT NULL,
            `quote_text` TEXT NOT NULL,
            `rating` TINYINT UNSIGNED NOT NULL DEFAULT 5,
            `is_active` TINYINT(1) NOT NULL DEFAULT 1,
            `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY (`id`)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci",

        "CREATE TABLE IF NOT EXISTS `sea_settings` (
            `setting_key` VARCHAR(80) NOT NULL,
            `setting_value` TEXT NOT NULL,
            `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            PRIMARY KEY (`setting_key`)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci"
    ];

    foreach ($sqlStatements as $sql) {
        $pdo->exec($sql);
    }

    // Seed default academy settings if empty
    $defaults = [
        'academy_email'  => 'seaglobalenglish@gmail.com',
        'academy_phone'  => '+91 74182 92525',
        'whatsapp_num'   => '917418292525',
        'academy_addr'   => 'No.10, Griffith 2nd Street, Issa Pallavaram, Chennai - 600043',
        'instagram_url'  => 'https://www.instagram.com/',
        'youtube_url'    => 'https://www.youtube.com/',
        'email_alerts'   => '1',
    ];
    $stmt = $pdo->prepare("INSERT IGNORE INTO `sea_settings` (`setting_key`, `setting_value`) VALUES (?, ?)");
    foreach ($defaults as $k => $v) {
        $stmt->execute([$k, $v]);
    }
}

function sea_json_response(array $data, int $status = 200): void {
    http_response_code($status);
    header('Content-Type: application/json; charset=UTF-8');
    header('Cache-Control: no-store, no-cache, must-revalidate');
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function sea_read_json_input(): array {
    $raw = file_get_contents('php://input');
    if ($raw !== false && trim($raw) !== '') {
        $decoded = json_decode($raw, true);
        if (is_array($decoded)) {
            return $decoded;
        }
    }
    return $_POST;
}
