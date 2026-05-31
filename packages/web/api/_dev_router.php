<?php
// Dev-only router for `php -S`. Routes /api/* and /uploads/* ; serves static otherwise.
$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
if (strpos($uri, '/api') === 0) {
    require __DIR__ . '/index.php';
    return true;
}
// uploads passthrough (none yet in dev)
return false;
