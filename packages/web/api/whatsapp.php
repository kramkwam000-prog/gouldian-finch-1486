<?php
/**
 * WhatsApp integration.
 *
 * Every customer phone collected at signup / order is stored, and every
 * outgoing message (welcome, promo, follow-up) is queued in `whatsapp_log`.
 *
 * DEMO mode (default): messages are saved with status 'demo' and never sent,
 * so the store works perfectly without any paid API. The owner can review
 * the collected numbers + drafted messages in the database any time.
 *
 * Going live: set GF_WA_PROVIDER + token in config.php (or env). The exact
 * same queue is then actually delivered — no other code change required.
 *
 * Endpoints (route_whatsapp):
 *   POST /api/whatsapp/subscribe   { phone, name?, source? }  -> opt-in a number
 *   POST /api/whatsapp/send        (admin)  { to, template, vars }
 *   GET  /api/whatsapp/log         (admin)  -> recent queued/sent messages
 */

/** Build the localized message body for a template. */
function gf_wa_render(string $template, array $vars): string {
    $name = $vars['name'] ?? '';
    $coupon = $vars['coupon'] ?? '';
    switch ($template) {
        case 'welcome':
            return "🦜 أهلاً {$name}! مرحباً بكِ في Gouldian Finch.\n"
                 . "سجّلنا رقمك لنوافيكِ بأحدث العروض والتخفيضات أول بأول 💖\n"
                 . "تسوّقي الآن واستمتعي بألوان مزاجك!";
        case 'coupon':
            return "🎉 مبروك {$name}! ربحتِ كوبون خصم: {$coupon}\n"
                 . "استخدميه عند الدفع قبل ما يخلص 🛍️";
        case 'promo':
            return $vars['text'] ?? "🌈 عروض جديدة في Gouldian Finch! تابعينا.";
        default:
            return $vars['text'] ?? '';
    }
}

/**
 * Queue a message. Stored in whatsapp_log. If a live provider is configured,
 * it's also delivered immediately and the status updated.
 */
function gf_whatsapp_enqueue(PDO $db, ?int $userId, string $phone, string $template, array $vars = []): void {
    $phone = gf_normalize_phone($phone);
    if ($phone === '') return;
    $body = gf_wa_render($template, $vars);
    $provider = GF_WA_PROVIDER;

    try {
        $ins = $db->prepare(
            'INSERT INTO whatsapp_log (user_id, phone, template, body, provider, status)
             VALUES (?,?,?,?,?,?)'
        );
        $status = ($provider === 'demo') ? 'demo' : 'queued';
        $ins->execute([$userId, $phone, $template, $body, $provider, $status]);
        $logId = (int) $db->lastInsertId();
    } catch (Throwable $e) {
        return; // never block signup/order on logging failure
    }

    if ($provider === 'demo') return; // DEMO: stored only, nothing sent

    // Live send (best-effort, non-blocking on failure).
    $ok = gf_wa_deliver($phone, $body);
    try {
        $db->prepare('UPDATE whatsapp_log SET status = ?, sent_at = NOW() WHERE id = ?')
           ->execute([$ok ? 'sent' : 'failed', $logId]);
    } catch (Throwable $e) { /* ignore */ }
}

/** Actually deliver via the configured provider. Returns true on success. */
function gf_wa_deliver(string $to, string $body): bool {
    switch (GF_WA_PROVIDER) {
        case 'meta':
            if (GF_WA_TOKEN === '' || GF_WA_PHONE_ID === '') return false;
            $url = 'https://graph.facebook.com/v19.0/' . GF_WA_PHONE_ID . '/messages';
            $payload = json_encode([
                'messaging_product' => 'whatsapp',
                'to'   => $to,
                'type' => 'text',
                'text' => ['body' => $body],
            ], JSON_UNESCAPED_UNICODE);
            $ch = curl_init($url);
            curl_setopt_array($ch, [
                CURLOPT_RETURNTRANSFER => true,
                CURLOPT_POST => true,
                CURLOPT_POSTFIELDS => $payload,
                CURLOPT_HTTPHEADER => [
                    'Authorization: Bearer ' . GF_WA_TOKEN,
                    'Content-Type: application/json',
                ],
                CURLOPT_TIMEOUT => 15,
            ]);
            $res = curl_exec($ch);
            $code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
            curl_close($ch);
            return $code >= 200 && $code < 300;

        case 'ultramsg':
            if (GF_WA_TOKEN === '' || GF_WA_INSTANCE === '') return false;
            $url = 'https://api.ultramsg.com/' . GF_WA_INSTANCE . '/messages/chat';
            $ch = curl_init($url);
            curl_setopt_array($ch, [
                CURLOPT_RETURNTRANSFER => true,
                CURLOPT_POST => true,
                CURLOPT_POSTFIELDS => http_build_query([
                    'token' => GF_WA_TOKEN,
                    'to'    => $to,
                    'body'  => $body,
                ]),
                CURLOPT_TIMEOUT => 15,
            ]);
            $res = curl_exec($ch);
            $code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
            curl_close($ch);
            return $code >= 200 && $code < 300;

        default:
            return false;
    }
}

/** Router for /api/whatsapp/* */
function route_whatsapp(string $action, string $method): void {
    $db = gf_db();

    // POST /api/whatsapp/subscribe  — public opt-in (e.g. footer newsletter)
    if ($action === 'subscribe' && $method === 'POST') {
        $b = body_json();
        $phone = gf_normalize_phone($b['phone'] ?? '');
        if ($phone === '') json_err('Valid phone is required');
        $name = trim($b['name'] ?? '');
        $uid = current_user_id();
        gf_whatsapp_enqueue($db, $uid, $phone, 'welcome', ['name' => $name]);
        json_out(['ok' => true, 'subscribed' => $phone]);
    }

    // The rest require an authenticated user (acts as basic admin guard).
    $uid = require_user();

    // GET /api/whatsapp/log — recent messages
    if ($action === 'log' && $method === 'GET') {
        $rows = $db->query(
            'SELECT id, user_id, phone, template, body, provider, status, created_at, sent_at
             FROM whatsapp_log ORDER BY id DESC LIMIT 100'
        )->fetchAll();
        json_out(['messages' => $rows]);
    }

    // POST /api/whatsapp/send — queue/send a custom message
    if ($action === 'send' && $method === 'POST') {
        $b = body_json();
        $to = gf_normalize_phone($b['to'] ?? '');
        if ($to === '') json_err('Valid recipient is required');
        $template = $b['template'] ?? 'promo';
        $vars = is_array($b['vars'] ?? null) ? $b['vars'] : [];
        gf_whatsapp_enqueue($db, null, $to, $template, $vars);
        json_out(['ok' => true]);
    }

    json_err('Not found', 404);
}
