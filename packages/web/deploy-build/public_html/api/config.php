<?php
/**
 * Database configuration.
 *
 * LOCAL DEV values are below. On Hostinger, replace these with the
 * credentials shown in hPanel -> Databases -> MySQL Databases.
 *
 * The deploy package ships a config.php with placeholders that the
 * store owner fills in. (See deploy/README.)
 */

// Allow environment overrides (used by the local dev PHP server).
$DB_HOST = getenv('GF_DB_HOST') ?: 'localhost';
$DB_NAME = getenv('GF_DB_NAME') ?: 'gouldian';
$DB_USER = getenv('GF_DB_USER') ?: 'gf';
$DB_PASS = getenv('GF_DB_PASS') !== false ? getenv('GF_DB_PASS') : 'gfpass';
$DB_PORT = getenv('GF_DB_PORT') ?: '3306';

/**
 * Social login (Google / Facebook) — OPTIONAL.
 * Fill these to enable "Continue with Google/Facebook".
 * Leave blank to disable (buttons will show a friendly notice).
 * Set the OAuth redirect URIs in the Google/Facebook consoles to:
 *   {YOUR_SITE}/api/auth/google/callback
 *   {YOUR_SITE}/api/auth/facebook/callback
 */
define('GF_SITE_URL',        getenv('GF_SITE_URL') ?: '');        // e.g. https://gouldianfinch.com  (auto-detected if blank)
define('GF_GOOGLE_ID',       getenv('GF_GOOGLE_ID') ?: '');
define('GF_GOOGLE_SECRET',   getenv('GF_GOOGLE_SECRET') ?: '');
define('GF_FACEBOOK_ID',     getenv('GF_FACEBOOK_ID') ?: '');
define('GF_FACEBOOK_SECRET', getenv('GF_FACEBOOK_SECRET') ?: '');

function gf_site_url(): string {
    if (GF_SITE_URL !== '') return rtrim(GF_SITE_URL, '/');
    $scheme = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? 'https' : 'http';
    $host = $_SERVER['HTTP_HOST'] ?? 'localhost';
    return $scheme . '://' . $host;
}

// Store-wide settings
define('GF_CURRENCY_EN', 'EGP');
define('GF_CURRENCY_AR', 'ج.م');
define('GF_SHIPPING_FLAT', 60.00);   // flat shipping fee (EGP)
define('GF_FREE_SHIP_OVER', 1500.00); // free shipping threshold

function gf_db(): PDO {
    static $pdo = null;
    if ($pdo !== null) return $pdo;

    global $DB_HOST, $DB_NAME, $DB_USER, $DB_PASS, $DB_PORT;
    $dsn = "mysql:host={$DB_HOST};port={$DB_PORT};dbname={$DB_NAME};charset=utf8mb4";
    try {
        $pdo = new PDO($dsn, $DB_USER, $DB_PASS, [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
        ]);
    } catch (PDOException $e) {
        http_response_code(500);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['error' => 'Database connection failed']);
        exit;
    }
    return $pdo;
}
