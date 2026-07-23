<?php
// api/product_delete.php
require_once __DIR__ . '/database.php';
verify_admin_session();

$id = isset($_GET['id']) ? trim($_GET['id']) : '';

if (empty($id)) {
    http_response_code(400);
    echo json_encode(["error" => "Product ID is required for deletion."]);
    exit();
}

$stmt = $pdo->prepare("DELETE FROM products WHERE id = ?");
$stmt->execute([$id]);

echo json_encode(["success" => true]);
