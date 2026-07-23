<?php
// api/categories.php
require_once __DIR__ . '/database.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $stmt = $pdo->query("SELECT * FROM product_categories ORDER BY id DESC");
    echo json_encode($stmt->fetchAll());
} elseif ($method === 'POST') {
    verify_admin_session();
    $data = get_request_data();
    $name = isset($data['name']) ? trim($data['name']) : '';
    $slug = isset($data['slug']) ? trim($data['slug']) : '';
    $description = isset($data['description']) ? trim($data['description']) : '';

    if (empty($name)) {
        http_response_code(400);
        echo json_encode(["error" => "Category name is required."]);
        exit();
    }
    if (empty($slug)) {
        $slug = strtolower(preg_replace('/[^a-zA-Z0-9]+/', '-', $name));
        $slug = trim($slug, '-');
    }

    $stmt = $pdo->prepare("INSERT INTO product_categories (name, slug, description) VALUES (?, ?, ?)");
    $stmt->execute([$name, $slug, $description]);
    $cat_id = $pdo->lastInsertId();

    echo json_encode(["success" => true, "category" => [
        "id" => $cat_id,
        "name" => $name,
        "slug" => $slug,
        "description" => $description
    ]]);
} elseif ($method === 'DELETE') {
    verify_admin_session();
    $id = isset($_GET['id']) ? trim($_GET['id']) : '';

    if (empty($id)) {
        http_response_code(400);
        echo json_encode(["error" => "Category ID is required for deletion."]);
        exit();
    }

    $stmt = $pdo->prepare("DELETE FROM product_categories WHERE id = ?");
    $stmt->execute([$id]);
    echo json_encode(["success" => true]);
} else {
    http_response_code(405);
    echo json_encode(["error" => "Method not allowed."]);
}
