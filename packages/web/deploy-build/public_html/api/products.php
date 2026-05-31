<?php
/** Products: list (with filters) + single (with sizes/colors/images). */

function gf_hydrate_product(PDO $db, array $p): array {
    $pid = (int) $p['id'];

    $sz = $db->prepare('SELECT label, price_override FROM product_sizes WHERE product_id = ? ORDER BY sort');
    $sz->execute([$pid]);
    $sizes = array_map(function ($r) {
        return ['label' => $r['label'], 'price' => $r['price_override'] !== null ? (float) $r['price_override'] : null];
    }, $sz->fetchAll());

    $cl = $db->prepare('SELECT name_en, name_ar, hex, image FROM product_colors WHERE product_id = ? ORDER BY sort');
    $cl->execute([$pid]);
    $colors = array_map(function ($r) {
        return [
            'name'  => ['en' => $r['name_en'], 'ar' => $r['name_ar']],
            'hex'   => $r['hex'],
            'image' => $r['image'],
        ];
    }, $cl->fetchAll());

    $im = $db->prepare('SELECT url, is_primary FROM product_images WHERE product_id = ? ORDER BY is_primary DESC, sort');
    $im->execute([$pid]);
    $images = array_map(fn($r) => $r['url'], $im->fetchAll());
    if (!$images) $images = [$p['image']];

    return [
        'id'       => $pid,
        'slug'     => $p['slug'],
        'name'     => ['en' => $p['name_en'], 'ar' => $p['name_ar']],
        'desc'     => ['en' => $p['desc_en'], 'ar' => $p['desc_ar']],
        'price'    => (float) $p['price'],
        'oldPrice' => $p['old_price'] !== null ? (float) $p['old_price'] : null,
        'category' => $p['category'],
        'subcategory' => $p['subcategory'],
        'subGroup' => $p['sub_group'],
        'badge'    => $p['badge_en'] ? ['en' => $p['badge_en'], 'ar' => $p['badge_ar']] : null,
        'color'    => $p['color'],
        'image'    => $p['image'],
        'images'   => $images,
        'sizes'    => $sizes,
        'colors'   => $colors,
        'featured' => (bool) $p['is_featured'],
    ];
}

function route_products(string $action, string $method): void {
    $db = gf_db();

    // GET /api/products  ?category=women&featured=1&q=dress
    if ($action === '' && $method === 'GET') {
        $where = ['is_active = 1'];
        $args = [];
        if (!empty($_GET['category'])) { $where[] = 'category = ?'; $args[] = $_GET['category']; }
        if (!empty($_GET['subcategory'])) { $where[] = 'subcategory = ?'; $args[] = $_GET['subcategory']; }
        if (!empty($_GET['subGroup'])) { $where[] = 'sub_group = ?'; $args[] = $_GET['subGroup']; }
        if (!empty($_GET['featured'])) { $where[] = 'is_featured = 1'; }
        if (!empty($_GET['q'])) {
            $where[] = '(name_en LIKE ? OR name_ar LIKE ?)';
            $args[] = '%' . $_GET['q'] . '%';
            $args[] = '%' . $_GET['q'] . '%';
        }
        $sql = 'SELECT * FROM products WHERE ' . implode(' AND ', $where) . ' ORDER BY id';
        $q = $db->prepare($sql);
        $q->execute($args);
        $rows = $q->fetchAll();
        json_out(['products' => array_map(fn($r) => gf_hydrate_product($db, $r), $rows)]);
    }

    // GET /api/products/{id-or-slug}
    if ($action !== '' && $method === 'GET') {
        if (ctype_digit($action)) {
            $q = $db->prepare('SELECT * FROM products WHERE id = ? AND is_active = 1');
            $q->execute([(int) $action]);
        } else {
            $q = $db->prepare('SELECT * FROM products WHERE slug = ? AND is_active = 1');
            $q->execute([$action]);
        }
        $p = $q->fetch();
        if (!$p) json_err('Product not found', 404);
        json_out(['product' => gf_hydrate_product($db, $p)]);
    }

    json_err('Not found', 404);
}
