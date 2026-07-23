<?php
// api/products.php
require_once __DIR__ . '/database.php';

$slug = isset($_GET['slug']) ? trim($_GET['slug']) : null;
$category = isset($_GET['category']) ? trim($_GET['category']) : null;
$search = isset($_GET['search']) ? trim($_GET['search']) : null;

if ($slug) {
    // Get single product
    $stmt = $pdo->prepare("SELECT p.*, c.name AS category_name FROM products p JOIN product_categories c ON p.category_id = c.id WHERE p.slug = ?");
    $stmt->execute([$slug]);
    $product = $stmt->fetch();

    if (!$product) {
        http_response_code(404);
        echo json_encode(["error" => "Product not found"]);
        exit();
    }

    // Get images
    $img_stmt = $pdo->prepare("SELECT image_url FROM product_images WHERE product_id = ?");
    $img_stmt->execute([$product['id']]);
    $product['images'] = array_column($img_stmt->fetchAll(), 'image_url');

    // Get specs (typical properties)
    $spec_stmt = $pdo->prepare("SELECT parameter, test_method, unit, value FROM product_typical_properties WHERE product_id = ?");
    $spec_stmt->execute([$product['id']]);
    $product['technical_specifications'] = $spec_stmt->fetchAll();

    // Decode JSON fields
    $product['applications'] = json_decode($product['applications'], true) ?: [];
    $product['benefits'] = json_decode($product['benefits'], true) ?: [];
    $product['advantages'] = json_decode($product['advantages'], true) ?: [];

    // Get 3 related products inside same category
    $rel_stmt = $pdo->prepare("SELECT p.id, p.name, p.slug, p.short_description FROM products p WHERE p.category_id = ? AND p.id != ? LIMIT 3");
    $rel_stmt->execute([$product['category_id'], $product['id']]);
    $related = $rel_stmt->fetchAll();

    echo json_encode([
        "product" => $product,
        "related" => $related
    ]);
} else {
    // List products
    $sql = "SELECT p.*, c.name AS category_name FROM products p JOIN product_categories c ON p.category_id = c.id WHERE 1=1";
    $params = [];

    if ($category) {
        $sql .= " AND (c.slug = ? OR c.name = ?)";
        $params[] = $category;
        $params[] = $category;
    }
    if ($search) {
        $sql .= " AND (p.name LIKE ? OR p.short_description LIKE ? OR p.full_description LIKE ?)";
        $like_term = "%$search%";
        $params[] = $like_term;
        $params[] = $like_term;
        $params[] = $like_term;
    }

    $sql .= " ORDER BY p.display_order ASC, p.id DESC";
    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);
    $products = $stmt->fetchAll();

    foreach ($products as &$p) {
        // Get images
        $img_stmt = $pdo->prepare("SELECT image_url FROM product_images WHERE product_id = ?");
        $img_stmt->execute([$p['id']]);
        $p['images'] = array_column($img_stmt->fetchAll(), 'image_url');

        // Get specs
        $spec_stmt = $pdo->prepare("SELECT parameter, test_method, unit, value FROM product_typical_properties WHERE product_id = ?");
        $spec_stmt->execute([$p['id']]);
        $p['technical_specifications'] = $spec_stmt->fetchAll();

        // Decode JSON/array fields
        $p['applications'] = json_decode($p['applications'], true) ?: [];
        $p['benefits'] = json_decode($p['benefits'], true) ?: [];
        $p['advantages'] = json_decode($p['advantages'], true) ?: [];
    }

    echo json_encode($products);
}
