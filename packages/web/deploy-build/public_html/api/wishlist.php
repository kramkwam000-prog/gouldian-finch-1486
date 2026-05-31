<?php
/** Wishlist: list, toggle, merge. */

function gf_wish_rows(PDO $db, int $uid): array {
    $q = $db->prepare(
        'SELECT w.product_id, p.slug, p.name_en, p.name_ar, p.image, p.price, p.old_price, p.category, p.color
         FROM wishlist_items w JOIN products p ON p.id = w.product_id
         WHERE w.user_id = ? ORDER BY w.id DESC'
    );
    $q->execute([$uid]);
    return array_map(function ($r) {
        return [
            'id'       => (int) $r['product_id'],
            'productId'=> (int) $r['product_id'],
            'slug'     => $r['slug'],
            'name'     => ['en' => $r['name_en'], 'ar' => $r['name_ar']],
            'image'    => $r['image'],
            'price'    => (float) $r['price'],
            'oldPrice' => $r['old_price'] !== null ? (float) $r['old_price'] : null,
            'category' => $r['category'],
            'color'    => $r['color'],
        ];
    }, $q->fetchAll());
}

function route_wishlist(string $action, string $method): void {
    $db = gf_db();
    $uid = require_user();

    // GET /api/wishlist
    if ($action === '' && $method === 'GET') {
        json_out(['items' => gf_wish_rows($db, $uid)]);
    }

    // POST /api/wishlist/toggle { productId }
    if ($action === 'toggle' && $method === 'POST') {
        $b = body_json();
        $pid = (int) ($b['productId'] ?? 0);
        if (!$pid) json_err('productId required');
        $f = $db->prepare('SELECT id FROM wishlist_items WHERE user_id=? AND product_id=?');
        $f->execute([$uid, $pid]);
        if ($f->fetch()) {
            $db->prepare('DELETE FROM wishlist_items WHERE user_id=? AND product_id=?')->execute([$uid, $pid]);
            $active = false;
        } else {
            $db->prepare('INSERT IGNORE INTO wishlist_items (user_id, product_id) VALUES (?,?)')->execute([$uid, $pid]);
            $active = true;
        }
        json_out(['active' => $active, 'items' => gf_wish_rows($db, $uid)]);
    }

    // POST /api/wishlist/merge { ids: [..] }
    if ($action === 'merge' && $method === 'POST') {
        $b = body_json();
        foreach (($b['ids'] ?? []) as $pid) {
            $pid = (int) $pid;
            if ($pid) $db->prepare('INSERT IGNORE INTO wishlist_items (user_id, product_id) VALUES (?,?)')->execute([$uid, $pid]);
        }
        json_out(['items' => gf_wish_rows($db, $uid)]);
    }

    json_err('Not found', 404);
}
