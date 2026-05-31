<?php
/** Orders: create (checkout), list own, single. */

function route_orders(string $action, string $method): void {
    $db = gf_db();

    // POST /api/orders  (guest allowed) -> place order
    if ($action === '' && $method === 'POST') {
        $b = body_json();
        $uid = current_user_id(); // nullable

        $fullName = trim($b['fullName'] ?? '');
        $phone    = trim($b['phone'] ?? '');
        $gov      = trim($b['governorate'] ?? '');
        $address  = trim($b['address'] ?? '');
        $items    = $b['items'] ?? [];

        if ($fullName === '' || $phone === '' || $gov === '' || $address === '')
            json_err('Please fill all required fields');
        if (!is_array($items) || count($items) === 0)
            json_err('Cart is empty');

        // Recompute prices server-side
        $subtotal = 0.0;
        $resolved = [];
        foreach ($items as $it) {
            $pid = (int) ($it['productId'] ?? 0);
            if (!$pid) continue;
            $size = $it['size'] ?? null;
            $color = $it['color'] ?? null;
            $qty = max(1, (int) ($it['qty'] ?? 1));
            $price = gf_unit_price($db, $pid, $size);
            if ($price <= 0) continue;
            $p = $db->prepare('SELECT name_en, name_ar, image FROM products WHERE id = ?');
            $p->execute([$pid]);
            $pr = $p->fetch();
            $img = $pr['image'] ?? null;
            if ($color) {
                $ci = $db->prepare('SELECT image FROM product_colors WHERE product_id=? AND name_en=? LIMIT 1');
                $ci->execute([$pid, $color]);
                $cim = $ci->fetchColumn();
                if ($cim) $img = $cim;
            }
            $subtotal += $price * $qty;
            $resolved[] = [
                'pid' => $pid, 'name_en' => $pr['name_en'], 'name_ar' => $pr['name_ar'],
                'image' => $img, 'size' => $size, 'color' => $color, 'qty' => $qty, 'price' => $price,
            ];
        }
        if (count($resolved) === 0) json_err('Cart is empty');

        // discount from coupon (wheel prizes)
        $discount = 0.0;
        $coupon = strtoupper(trim($b['coupon'] ?? ''));
        $coupons = ['FINCH5'=>0.05,'FINCH10'=>0.10,'FINCH15'=>0.15,'FINCH20'=>0.20,'FINCH25'=>0.25];
        $freeShipCoupon = ($coupon === 'FREESHIP');
        if (isset($coupons[$coupon])) $discount = round($subtotal * $coupons[$coupon], 2);

        $shipping = ($subtotal >= GF_FREE_SHIP_OVER || $freeShipCoupon) ? 0.0 : GF_SHIPPING_FLAT;
        $total = max(0, $subtotal - $discount) + $shipping;

        $db->beginTransaction();
        $o = $db->prepare('INSERT INTO orders
            (user_id, full_name, phone, email, governorate, city, address, notes, payment,
             subtotal, shipping, discount, total, coupon, status)
            VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)');
        $o->execute([
            $uid, $fullName, $phone, ($b['email'] ?? null) ?: null, $gov,
            ($b['city'] ?? null) ?: null, $address, ($b['notes'] ?? null) ?: null,
            'cod', $subtotal, $shipping, $discount, $total, $coupon ?: null, 'pending',
        ]);
        $oid = (int) $db->lastInsertId();

        $oi = $db->prepare('INSERT INTO order_items
            (order_id, product_id, name_en, name_ar, image, size, color, qty, unit_price)
            VALUES (?,?,?,?,?,?,?,?,?)');
        foreach ($resolved as $r) {
            $oi->execute([$oid, $r['pid'], $r['name_en'], $r['name_ar'], $r['image'],
                $r['size'], $r['color'], $r['qty'], $r['price']]);
        }

        if ($uid) $db->prepare('DELETE FROM cart_items WHERE user_id = ?')->execute([$uid]);
        $db->commit();

        json_out(['order' => [
            'id' => $oid, 'subtotal' => $subtotal, 'shipping' => $shipping,
            'discount' => $discount, 'total' => $total, 'status' => 'pending',
        ]]);
    }

    // GET /api/orders -> own orders
    if ($action === '' && $method === 'GET') {
        $uid = require_user();
        $q = $db->prepare('SELECT * FROM orders WHERE user_id = ? ORDER BY id DESC');
        $q->execute([$uid]);
        $orders = [];
        foreach ($q->fetchAll() as $o) {
            $it = $db->prepare('SELECT * FROM order_items WHERE order_id = ?');
            $it->execute([$o['id']]);
            $orders[] = gf_order_public($o, $it->fetchAll());
        }
        json_out(['orders' => $orders]);
    }

    // GET /api/orders/{id}
    if ($action !== '' && $method === 'GET') {
        $uid = require_user();
        $q = $db->prepare('SELECT * FROM orders WHERE id = ? AND user_id = ?');
        $q->execute([(int) $action, $uid]);
        $o = $q->fetch();
        if (!$o) json_err('Order not found', 404);
        $it = $db->prepare('SELECT * FROM order_items WHERE order_id = ?');
        $it->execute([$o['id']]);
        json_out(['order' => gf_order_public($o, $it->fetchAll())]);
    }

    json_err('Not found', 404);
}

function gf_order_public(array $o, array $items): array {
    return [
        'id'          => (int) $o['id'],
        'fullName'    => $o['full_name'],
        'phone'       => $o['phone'],
        'governorate' => $o['governorate'],
        'address'     => $o['address'],
        'subtotal'    => (float) $o['subtotal'],
        'shipping'    => (float) $o['shipping'],
        'discount'    => (float) $o['discount'],
        'total'       => (float) $o['total'],
        'status'      => $o['status'],
        'createdAt'   => $o['created_at'],
        'items'       => array_map(function ($i) {
            return [
                'name'  => ['en' => $i['name_en'], 'ar' => $i['name_ar']],
                'image' => $i['image'],
                'size'  => $i['size'],
                'color' => $i['color'],
                'qty'   => (int) $i['qty'],
                'price' => (float) $i['unit_price'],
            ];
        }, $items),
    ];
}
