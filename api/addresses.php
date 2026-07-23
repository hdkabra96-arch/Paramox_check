<?php
// api/addresses.php
require_once __DIR__ . '/database.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $stmt = $pdo->query("SELECT * FROM office_addresses ORDER BY id ASC");
    echo json_encode($stmt->fetchAll());
} elseif ($method === 'POST') {
    verify_admin_session();
    $data = get_request_data();
    
    $action = isset($_GET['action']) ? $_GET['action'] : 'create';
    
    if ($action === 'create') {
        $title = isset($data['title']) ? trim($data['title']) : '';
        $address_text = isset($data['address_text']) ? trim($data['address_text']) : '';
        $is_primary = isset($data['is_primary']) ? (bool)$data['is_primary'] : false;

        if (empty($title) || empty($address_text)) {
            http_response_code(400);
            echo json_encode(["error" => "Title and address text are required."]);
            exit();
        }

        if ($is_primary) {
            // Unmark existing primary
            $pdo->query("UPDATE office_addresses SET is_primary = FALSE");
        }

        $stmt = $pdo->prepare("INSERT INTO office_addresses (title, address_text, is_primary) VALUES (?, ?, ?)");
        $stmt->execute([$title, $address_text, $is_primary ? 1 : 0]);
        $addr_id = $pdo->lastInsertId();

        echo json_encode(["success" => true, "address" => [
            "id" => $addr_id,
            "title" => $title,
            "address_text" => $address_text,
            "is_primary" => $is_primary
        ]]);
    } elseif ($action === 'update') {
        $id = isset($_GET['id']) ? trim($_GET['id']) : '';
        if (empty($id)) {
            http_response_code(400);
            echo json_encode(["error" => "Address ID is required for updates."]);
            exit();
        }

        $stmt = $pdo->prepare("SELECT * FROM office_addresses WHERE id = ?");
        $stmt->execute([$id]);
        $addr = $stmt->fetch();
        if (!$addr) {
            http_response_code(404);
            echo json_encode(["error" => "Address not found."]);
            exit();
        }

        $title = isset($data['title']) ? trim($data['title']) : $addr['title'];
        $address_text = isset($data['address_text']) ? trim($data['address_text']) : $addr['address_text'];
        $is_primary = isset($data['is_primary']) ? (bool)$data['is_primary'] : (bool)$addr['is_primary'];

        if ($is_primary) {
            $pdo->query("UPDATE office_addresses SET is_primary = FALSE");
        }

        $up = $pdo->prepare("UPDATE office_addresses SET title = ?, address_text = ?, is_primary = ? WHERE id = ?");
        $up->execute([$title, $address_text, $is_primary ? 1 : 0, $id]);

        echo json_encode(["success" => true]);
    }
} elseif ($method === 'DELETE') {
    verify_admin_session();
    $id = isset($_GET['id']) ? trim($_GET['id']) : '';

    if (empty($id)) {
        http_response_code(400);
        echo json_encode(["error" => "Address ID is required for deletion."]);
        exit();
    }

    $stmt = $pdo->prepare("DELETE FROM office_addresses WHERE id = ?");
    $stmt->execute([$id]);
    echo json_encode(["success" => true]);
} else {
    http_response_code(405);
    echo json_encode(["error" => "Method not allowed."]);
}
