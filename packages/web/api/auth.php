<?php
/** Auth: register, login, logout, me. */

function gf_user_public(array $u): array {
    return [
        'id'    => (int) $u['id'],
        'name'  => $u['name'],
        'email' => $u['email'],
        'phone' => $u['phone'] ?? null,
    ];
}

function route_auth(string $action, string $method): void {
    $db = gf_db();
    gf_start_session();

    // POST /api/auth/register
    if ($action === 'register' && $method === 'POST') {
        $b = body_json();
        $name  = trim($b['name'] ?? '');
        $email = strtolower(trim($b['email'] ?? ''));
        $phone = trim($b['phone'] ?? '');
        $pass  = (string) ($b['password'] ?? '');

        if ($name === '' || $email === '' || $pass === '')
            json_err('Name, email and password are required');
        if (!filter_var($email, FILTER_VALIDATE_EMAIL))
            json_err('Invalid email');
        // Phone is mandatory for WhatsApp follow-up / marketing.
        $phoneNorm = gf_normalize_phone($phone);
        if ($phoneNorm === '')
            json_err('Phone number is required');
        if (strlen($pass) < 6)
            json_err('Password must be at least 6 characters');

        $chk = $db->prepare('SELECT id FROM users WHERE email = ?');
        $chk->execute([$email]);
        if ($chk->fetch()) json_err('Email already registered', 409);

        $hash = password_hash($pass, PASSWORD_DEFAULT);
        $ins = $db->prepare('INSERT INTO users (name, email, phone, password_hash) VALUES (?,?,?,?)');
        $ins->execute([$name, $email, $phoneNorm, $hash]);
        $uid = (int) $db->lastInsertId();
        $_SESSION['uid'] = $uid;

        // Queue a WhatsApp welcome / follow-up message (DEMO until API key added).
        gf_whatsapp_enqueue($db, $uid, $phoneNorm, 'welcome', [
            'name' => $name,
        ]);

        json_out(['user' => ['id' => $uid, 'name' => $name, 'email' => $email, 'phone' => $phoneNorm]]);
    }

    // POST /api/auth/login
    if ($action === 'login' && $method === 'POST') {
        $b = body_json();
        $email = strtolower(trim($b['email'] ?? ''));
        $pass  = (string) ($b['password'] ?? '');
        if ($email === '' || $pass === '') json_err('Email and password are required');

        $q = $db->prepare('SELECT * FROM users WHERE email = ?');
        $q->execute([$email]);
        $u = $q->fetch();
        if (!$u || !password_verify($pass, $u['password_hash']))
            json_err('Invalid email or password', 401);

        $_SESSION['uid'] = (int) $u['id'];
        json_out(['user' => gf_user_public($u)]);
    }

    // POST /api/auth/logout
    if ($action === 'logout' && $method === 'POST') {
        $_SESSION = [];
        if (ini_get('session.use_cookies')) {
            $p = session_get_cookie_params();
            setcookie(session_name(), '', time() - 42000, $p['path'], $p['domain'], $p['secure'], $p['httponly']);
        }
        session_destroy();
        json_out(['ok' => true]);
    }

    // GET /api/auth/me
    if ($action === 'me' && $method === 'GET') {
        $uid = current_user_id();
        if (!$uid) json_out(['user' => null]);
        $q = $db->prepare('SELECT * FROM users WHERE id = ?');
        $q->execute([$uid]);
        $u = $q->fetch();
        json_out(['user' => $u ? gf_user_public($u) : null]);
    }

    // ── SOCIAL LOGIN ──────────────────────────────────────────────
    // GET /api/auth/google      -> redirect to Google consent
    // GET /api/auth/google/callback
    // GET /api/auth/facebook    -> redirect to Facebook
    // GET /api/auth/facebook/callback
    if (($action === 'google' || $action === 'facebook') && $method === 'GET') {
        gf_oauth_start($action);
    }
    if (($action === 'google/callback' || $action === 'facebook/callback') && $method === 'GET') {
        $prov = explode('/', $action)[0];
        gf_oauth_callback($db, $prov);
    }

    json_err('Not found', 404);
}

/** Redirect the browser to the provider's consent screen. */
function gf_oauth_start(string $prov): void {
    $id = $prov === 'google' ? GF_GOOGLE_ID : GF_FACEBOOK_ID;
    if ($id === '') {
        // Not configured — bounce back with a flag the UI can read.
        header('Location: ' . gf_site_url() . '/login?social=unavailable');
        exit;
    }
    $state = bin2hex(random_bytes(16));
    $_SESSION['oauth_state'] = $state;
    $redirect = gf_site_url() . "/api/auth/{$prov}/callback";

    if ($prov === 'google') {
        $url = 'https://accounts.google.com/o/oauth2/v2/auth?' . http_build_query([
            'client_id'     => GF_GOOGLE_ID,
            'redirect_uri'  => $redirect,
            'response_type' => 'code',
            'scope'         => 'openid email profile',
            'state'         => $state,
            'prompt'        => 'select_account',
        ]);
    } else {
        $url = 'https://www.facebook.com/v19.0/dialog/oauth?' . http_build_query([
            'client_id'     => GF_FACEBOOK_ID,
            'redirect_uri'  => $redirect,
            'response_type' => 'code',
            'scope'         => 'email,public_profile',
            'state'         => $state,
        ]);
    }
    header('Location: ' . $url);
    exit;
}

/** Handle the provider callback: exchange code, fetch profile, upsert user. */
function gf_oauth_callback(PDO $db, string $prov): void {
    $site = gf_site_url();
    $fail = function (string $why) use ($site) {
        header('Location: ' . $site . '/login?social=failed&why=' . urlencode($why));
        exit;
    };

    if (($_GET['state'] ?? '') === '' || ($_GET['state'] ?? '') !== ($_SESSION['oauth_state'] ?? '__x')) $fail('state');
    unset($_SESSION['oauth_state']);
    $code = $_GET['code'] ?? '';
    if ($code === '') $fail('code');

    $redirect = "{$site}/api/auth/{$prov}/callback";
    $email = null; $name = null; $pid = null; $avatar = null;

    if ($prov === 'google') {
        $tok = gf_http_post('https://oauth2.googleapis.com/token', [
            'code'          => $code,
            'client_id'     => GF_GOOGLE_ID,
            'client_secret' => GF_GOOGLE_SECRET,
            'redirect_uri'  => $redirect,
            'grant_type'    => 'authorization_code',
        ]);
        if (empty($tok['access_token'])) $fail('token');
        $me = gf_http_get('https://www.googleapis.com/oauth2/v2/userinfo', $tok['access_token']);
        $email = $me['email'] ?? null; $name = $me['name'] ?? null;
        $pid = $me['id'] ?? null; $avatar = $me['picture'] ?? null;
    } else {
        $tok = gf_http_get('https://graph.facebook.com/v19.0/oauth/access_token?' . http_build_query([
            'client_id'     => GF_FACEBOOK_ID,
            'client_secret' => GF_FACEBOOK_SECRET,
            'redirect_uri'  => $redirect,
            'code'          => $code,
        ]));
        if (empty($tok['access_token'])) $fail('token');
        $me = gf_http_get('https://graph.facebook.com/me?fields=id,name,email,picture&access_token=' . urlencode($tok['access_token']));
        $email = $me['email'] ?? null; $name = $me['name'] ?? null;
        $pid = $me['id'] ?? null; $avatar = $me['picture']['data']['url'] ?? null;
    }

    if (!$pid) $fail('profile');
    if (!$email) $email = $prov . '_' . $pid . '@social.gouldianfinch';
    if (!$name) $name = 'Finch Friend';

    // Link by provider_id, else by email, else create.
    $q = $db->prepare('SELECT * FROM users WHERE (provider = ? AND provider_id = ?) OR email = ? LIMIT 1');
    $q->execute([$prov, $pid, strtolower($email)]);
    $u = $q->fetch();
    if ($u) {
        $upd = $db->prepare('UPDATE users SET provider = ?, provider_id = ?, avatar = COALESCE(?, avatar) WHERE id = ?');
        $upd->execute([$prov, $pid, $avatar, $u['id']]);
        $uid = (int) $u['id'];
    } else {
        $ins = $db->prepare('INSERT INTO users (name, email, provider, provider_id, avatar) VALUES (?,?,?,?,?)');
        $ins->execute([$name, strtolower($email), $prov, $pid, $avatar]);
        $uid = (int) $db->lastInsertId();
    }
    $_SESSION['uid'] = $uid;
    header('Location: ' . $site . '/?social=ok');
    exit;
}

function gf_http_post(string $url, array $data): array {
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_POST => true,
        CURLOPT_POSTFIELDS => http_build_query($data),
        CURLOPT_TIMEOUT => 15,
    ]);
    $res = curl_exec($ch); curl_close($ch);
    return $res ? (json_decode($res, true) ?: []) : [];
}
function gf_http_get(string $url, ?string $bearer = null): array {
    $ch = curl_init($url);
    $opts = [CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 15];
    if ($bearer) $opts[CURLOPT_HTTPHEADER] = ['Authorization: Bearer ' . $bearer];
    curl_setopt_array($ch, $opts);
    $res = curl_exec($ch); curl_close($ch);
    return $res ? (json_decode($res, true) ?: []) : [];
}
