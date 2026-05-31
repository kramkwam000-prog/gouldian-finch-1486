<?php
/** Cart: list, add, update qty, remove, clear, merge (from guest localStorage). */

function gf_cart_rows(PDO $db, int $uid): array {
    $q = $db->prepare(
        'SELECT c.id, c.product_id, c.size, c.color, c.qty, c.unit_price,
                p.name_en, p.name_ar, p.image, p.slug, p.category
         FROM cart_items c JOIN products p ON p.id = c.product_id
         WHERE c.user_id = ? ORDER BY c.id'
    );
    $q->execute([$uid]);
    $items = [];
    foreach ($q->fetchAll() as $r) {
        // color image override
        $img = $r['image'];
        if ($r['color']) {
            $ci = $db->prepare('SELECT image FROM product_colors WHERE product_id = ? AND name_en = ? LIMIT 1');
            $ci->execute([$r['product_id'], $r['color']]);
            $ci_img = $ci->fetchColumn();
            if ($ci_img) $img = $ci_img;
        }
        $items[] = [
            'id'        => (int) $r['id'],
            'productId' => (int) $r['product_id'],
            'slug'      => $r['slug'],
            'name'      => ['en' => $r['name_en'], 'ar' => $r['name_ar']],
            'image'     => $img,
            'size'      => $r['size'],
            'color'     => $r['color'],
            'qty'       => (int) $r['qty'],
            'price'     => (float) $r['unit_price'],
        ];
    }
    return $items;
}

function route_cart(string $action, string $method): void {
    $db = gf_db();
    $uid = require_user();

    // GET /api/cart
    if ($action === '' && $method === 'GET') {
        json_out(['items' => gf_cart_rows($db, $uid)]);
    }

    // POST /api/cart  { productId, size, color, qty }
    if ($action === '' && $method === 'POST') {
        $b = body_json();
        $pid = (int) ($b['productId'] ?? 0);
        $size = $b['size'] ?? null;
        $color = $b['color'] ?? null;
        $qty = max(1, (int) ($b['qty'] ?? 1));
        if (!$pid) json_err('productId required');

        $price = gf_unit_price($db, $pid, $size);
        if ($price <= 0) json_err('Invalid product');

        // merge same line
        $f = $db->prepare('SELECT id, qty FROM cart_items WHERE user_id=? AND product_id=? AND
            (size <=> ?) AND (color <=> ?) LIMIT 1');
        $f->execute([$uid, $pid, $size, $color]);
        $ex = $f->fetch();
        if ($ex) {
            $u = $db->prepare('UPDATE cart_items SET qty = qty + ?, unit_price = ? WHERE id = ?');
            $u->execute([$qty, $price, $ex['id']]);
        } else {
            $i = $db->prepare('INSERT INTO cart_items (user_id, product_id, size, color, qty, unit_price)
                VALUES (?,?,?,?,?,?)');
            $i->execute([$uid, $pid, $size, $color, $qty, $price]);
        }
        json_out(['items' => gf_cart_rows($db, $uid)]);
    }

    // PUT /api/cart/{id}  { qty }
    if ($action !== '' && $method === 'PUT') {
        $b = body_json();
        $qty = (int) ($b['qty'] ?? 1);
        if ($qty < 1) $qty = 1;
        $u = $db->prepare('UPDATE cart_items SET qty = ? WHERE id = ? AND user_id = ?');
        $u->execute([$qty, (int) $action, $uid]);
        json_out(['items' => gf_cart_rows($db, $uid)]);
    }

    // DELETE /api/cart/{id}
    if ($action !== '' && $method === 'DELETE') {
        $d = $db->prepare('DELETE FROM cart_items WHERE id = ? AND user_id = ?');
        $d->execute([(int) $action, $uid]);
        json_out(['items' => gf_cart_rows($db, $uid)]);
    }

    // POST /api/cart/clear
    if ($action === 'clear' && $method === 'POST') {
        $db->prepare('DELETE FROM cart_items WHERE user_id = ?')->execute([$uid]);
        json_out(['items' => []]);
    }

    // POST /api/cart/merge  { items: [{productId,size,color,qty}] }
    if ($action === 'merge' && $method === 'POST') {
        $b = body_json();
        $items = $b['items'] ?? [];
        foreach ($items as $it) {
            $pid = (int) ($it['productId'] ?? 0);
            if (!$pid) continue;
            $size = $it['size'] ?? null;
            $color = $it['color'] ?? null;
            $qty = max(1, (int) ($it['qty'] ?? 1));
            $price = gf_unit_price($db, $pid, $size);
            if ($price <= 0) continue;
            $f = $db->prepare('SELECT id FROM cart_items WHERE user_id=? AND product_id=? AND
                (size <=> ?) AND (color <=> ?) LIMIT 1');
            $f->execute([$uid, $pid, $size, $color]);
            $ex = $f->fetch();
            if ($ex) {
                $db->prepare('UPDATE cart_items SET qty = qty + ?, unit_price = ? WHERE id = ?')
                   ->execute([$qty, $price, $ex['id']]);
            } else {
                $db->prepare('INSERT INTO cart_items (user_id,product_id,size,color,qty,unit_price) VALUES (?,?,?,?,?,?)')
                   ->execute([$uid, $pid, $size, $color, $qty, $price]);
            }
        }
        json_out(['items' => gf_cart_rows($db, $uid)]);
    }

    json_err('Not found', 404);
}
