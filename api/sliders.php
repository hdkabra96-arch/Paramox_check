<?php
// api/sliders.php
require_once __DIR__ . '/database.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $stmt = $pdo->query("SELECT * FROM sliders ORDER BY display_order ASC, id DESC");
    echo json_encode($stmt->fetchAll());
} elseif ($method === 'POST') {
    verify_admin_session();
    $data = get_request_data();
    
    $action = isset($_GET['action']) ? $_GET['action'] : 'create';
    
    if ($action === 'create') {
        $title = isset($data['title']) ? trim($data['title']) : null;
        $subtitle = isset($data['subtitle']) ? trim($data['subtitle']) : null;
        $image_url = isset($data['image_url']) ? trim($data['image_url']) : '';
        $action_text = isset($data['action_text']) ? trim($data['action_text']) : null;
        $action_link = isset($data['action_link']) ? trim($data['action_link']) : null;
        $display_order = isset($data['display_order']) ? (int)$data['display_order'] : 0;
        $is_active = isset($data['is_active']) ? (bool)$data['is_active'] : true;

        if (empty($image_url)) {
            http_response_code(400);
            echo json_encode(["error" => "Image URL is required for sliders."]);
            exit();
        }

        $stmt = $pdo->prepare("INSERT INTO sliders (title, subtitle, image_url, action_text, action_link, display_order, is_active) VALUES (?, ?, ?, ?, ?, ?, ?)");
        $stmt->execute([$title, $subtitle, $image_url, $action_text, $action_link, $display_order, $is_active ? 1 : 0]);
        $slider_id = $pdo->lastInsertId();

        echo json_encode(["success" => true, "slider" => [
            "id" => $slider_id,
            "title" => $title,
            "subtitle" => $subtitle,
            "image_url" => $image_url,
            "action_text" => $action_text,
            "action_link" => $action_link,
            "display_order" => $display_order,
            "is_active" => $is_active
        ]]);
    } elseif ($action === 'update') {
        $id = isset($_GET['id']) ? trim($_GET['id']) : '';
        if (empty($id)) {
            http_response_code(400);
            echo json_encode(["error" => "Slider ID is required for updates."]);
            exit();
        }

        $stmt = $pdo->prepare("SELECT * FROM sliders WHERE id = ?");
        $stmt->execute([$id]);
        $slider = $stmt->fetch();
        if (!$slider) {
            http_response_code(404);
            echo json_encode(["error" => "Slider not found."]);
            exit();
        }

        $title = isset($data['title']) ? trim($data['title']) : $slider['title'];
        $subtitle = isset($data['subtitle']) ? trim($data['subtitle']) : $slider['subtitle'];
        $image_url = isset($data['image_url']) ? trim($data['image_url']) : $slider['image_url'];
        $action_text = isset($data['action_text']) ? trim($data['action_text']) : $slider['action_text'];
        $action_link = isset($data['action_link']) ? trim($data['action_link']) : $slider['action_link'];
        $display_order = isset($data['display_order']) ? (int)$data['display_order'] : (int)$slider['display_order'];
        $is_active = isset($data['is_active']) ? (bool)$data['is_active'] : (bool)$slider['is_active'];

        $up = $pdo->prepare("UPDATE sliders SET title = ?, subtitle = ?, image_url = ?, action_text = ?, action_link = ?, display_order = ?, is_active = ? WHERE id = ?");
        $up->execute([$title, $subtitle, $image_url, $action_text, $action_link, $display_order, $is_active ? 1 : 0, $id]);

        echo json_encode(["success" => true]);
    }
} elseif ($method === 'DELETE') {
    verify_admin_session();
    $id = isset($_GET['id']) ? trim($_GET['id']) : '';

    if (empty($id)) {
        http_response_code(400);
        echo json_encode(["error" => "Slider ID is required for deletion."]);
        exit();
    }

    $stmt = $pdo->prepare("DELETE FROM sliders WHERE id = ?");
    $stmt->execute([$id]);
    echo json_encode(["success" => true]);
} else {
    http_response_code(405);
    echo json_encode(["error" => "Method not allowed."]);
}
