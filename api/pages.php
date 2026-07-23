<?php
// api/pages.php
require_once __DIR__ . '/database.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $stmt = $pdo->query("SELECT * FROM seo_pages");
    echo json_encode($stmt->fetchAll());
} elseif ($method === 'POST') {
    verify_admin_session();
    $data = get_request_data();
    
    $route_path = isset($data['route_path']) ? trim($data['route_path']) : '';
    $title = isset($data['title']) ? trim($data['title']) : '';
    $description = isset($data['description']) ? trim($data['description']) : '';
    $keywords = isset($data['keywords']) ? trim($data['keywords']) : '';

    if (empty($route_path)) {
        http_response_code(400);
        echo json_encode(["error" => "Route Path is required."]);
        exit();
    }

    $stmt = $pdo->prepare("INSERT INTO seo_pages (route_path, title, description, keywords) VALUES (?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE title = VALUES(title), description = VALUES(description), keywords = VALUES(keywords)");
    $stmt->execute([$route_path, $title, $description, $keywords]);

    echo json_encode(["success" => true]);
} else {
    http_response_code(405);
    echo json_encode(["error" => "Method not allowed."]);
}
