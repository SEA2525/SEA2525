<?php
/**
 * S.E.A Admin Session & CSRF Security Helper
 */

declare(strict_types=1);

require_once __DIR__ . '/config.php';

function sea_start_session(): void {
    if (session_status() === PHP_SESSION_ACTIVE) {
        return;
    }
    $isHttps = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off')
        || (($_SERVER['SERVER_PORT'] ?? '') === '443');

    session_set_cookie_params([
        'lifetime' => 0,
        'path'     => '/',
        'domain'   => '',
        'secure'   => $isHttps,
        'httponly' => true,
        'samesite' => 'Lax',
    ]);
    session_name('SEA_ADMIN_SESS');
    session_start();

    if (empty($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }
}

function sea_get_csrf_token(): string {
    sea_start_session();
    return (string)($_SESSION['csrf_token'] ?? '');
}

function sea_verify_csrf(?string $token): bool {
    sea_start_session();
    $expected = (string)($_SESSION['csrf_token'] ?? '');
    return $expected !== '' && is_string($token) && hash_equals($expected, $token);
}

function sea_is_logged_in(): bool {
    sea_start_session();
    return !empty($_SESSION['sea_admin_id']) && !empty($_SESSION['sea_admin_user']);
}

function sea_require_admin(): array {
    if (!sea_is_logged_in()) {
        sea_json_response(['ok' => false, 'error' => 'Unauthorized. Please log in.'], 401);
    }
    return [
        'id'        => (int)$_SESSION['sea_admin_id'],
        'username'  => (string)$_SESSION['sea_admin_user'],
        'full_name' => (string)($_SESSION['sea_admin_name'] ?? 'Admin'),
    ];
}
