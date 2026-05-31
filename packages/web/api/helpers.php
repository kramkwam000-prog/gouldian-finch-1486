<?php
/** Shared helpers: JSON I/O, sessions, auth guard. */

function gf_start_session(): void {
    if (session_status() === PHP_SESSION_NONE) {
        session_set_cookie_params([
            'lifetime' => 60 * 60 * 24 * 30, // 30 days
            'path'     => '/',
            'httponly' => true,
            'samesite' => 'Lax',
        ]);
        session_name('GFSESSID');
        session_start();
    }
}

function json_out($data, int $code = 200): void {
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

function json_err(string $msg, int $code = 400): void {
    json_out(['error' => $msg], $code);
}

function body_json(): array {
    $raw = file_get_contents('php://input');
    if (!$raw) return [];
    $d = json_decode($raw, true);
    return is_array($d) ? $d : [];
}

function current_user_id(): ?int {
    gf_start_session();
    return isset($_SESSION['uid']) ? (int) $_SESSION['uid'] : null;
}

function require_user(): int {
    $uid = current_user_id();
    if (!$uid) json_err('Not authenticated', 401);
    return $uid;
}

/**
 * Normalize a phone number to international digits (no +, no spaces).
 * Egyptian local formats are converted using GF_WA_DEFAULT_CC:
 *   01080801179      -> 201080801179
 *   +20 108 080 1179 -> 201080801179
 *   00201080801179   -> 201080801179
 * Returns '' if there aren't enough digits to be a real number.
 */
function gf_normalize_phone(string $raw): string {
    $d = preg_replace('/[^0-9]/', '', $raw);
    if ($d === '') return '';
    // strip international prefix 00
    if (strpos($d, '00') === 0) $d = substr($d, 2);
    // local leading zero -> add default country code
    if (strpos($d, '0') === 0) {
        $cc = defined('GF_WA_DEFAULT_CC') ? GF_WA_DEFAULT_CC : '20';
        $d = $cc . ltrim($d, '0');
    }
    // must be a plausible length
    if (strlen($d) < 10 || strlen($d) > 15) return '';
    return $d;
}

/** Compute unit price for a product+size (size may override price). */
function gf_unit_price(PDO $db, int $productId, ?string $size): float {
    $p = $db->prepare('SELECT price FROM products WHERE id = ?');
    $p->execute([$productId]);
    $base = $p->fetchColumn();
    if ($base === false) return 0.0;
    $base = (float) $base;
    if ($size) {
        $s = $db->prepare('SELECT price_override FROM product_sizes WHERE product_id = ? AND label = ?');
        $s->execute([$productId, $size]);
        $ov = $s->fetchColumn();
        if ($ov !== false && $ov !== null) return (float) $ov;
    }
    return $base;
}
