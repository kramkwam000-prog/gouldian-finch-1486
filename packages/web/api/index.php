<?php
/**
 * Gouldian Finch API — front controller / router.
 * All /api/* requests are routed here by .htaccess (or php -S in dev).
 *
 * Routes:
 *   /api/health
 *   /api/auth/{register|login|logout|me}
 *   /api/products            /api/products/{id|slug}
 *   /api/cart  ...           /api/cart/{id}  /api/cart/clear  /api/cart/merge
 *   /api/wishlist            /api/wishlist/toggle  /api/wishlist/merge
 *   /api/orders              /api/orders/{id}
 */

error_reporting(E_ALL);
ini_set('display_errors', '0'); // never leak errors to JSON clients

require __DIR__ . '/config.php';
require __DIR__ . '/helpers.php';
require __DIR__ . '/cors.php';
require __DIR__ . '/auth.php';
require __DIR__ . '/products.php';
require __DIR__ . '/cart.php';
require __DIR__ . '/wishlist.php';
require __DIR__ . '/orders.php';
require __DIR__ . '/whatsapp.php';

set_exception_handler(function ($e) {
    json_err('Server error', 500);
});

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

// Resolve path -> strip everything up to and including "/api"
$uri = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?? '/';
$uri = rawurldecode($uri);
$pos = strpos($uri, '/api');
$path = $pos !== false ? substr($uri, $pos + 4) : $uri; // after /api
$path = trim($path, '/');
$parts = $path === '' ? [] : explode('/', $path);

$resource = $parts[0] ?? '';
// action = everything after the resource (e.g. "google/callback")
$action   = count($parts) > 1 ? implode('/', array_slice($parts, 1)) : '';

if ($resource === 'health') json_out(['status' => 'ok', 'time' => date('c')]);

switch ($resource) {
    case 'auth':      route_auth($action, $method); break;
    case 'products':  route_products($action, $method); break;
    case 'cart':      route_cart($action, $method); break;
    case 'wishlist':  route_wishlist($action, $method); break;
    case 'orders':    route_orders($action, $method); break;
    case 'whatsapp':  route_whatsapp($action, $method); break;
    default:          json_err('Not found', 404);
}
