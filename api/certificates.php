<?php
// api/certificates.php
require_once __DIR__ . '/database.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $stmt = $pdo->query("SELECT * FROM certificates ORDER BY id DESC");
    echo json_encode($stmt->fetchAll());
} elseif ($method === 'POST') {
    verify_admin_session();
    $data = get_request_data();
    
    $action = isset($_GET['action']) ? $_GET['action'] : 'create';
    
    if ($action === 'create') {
        $title = isset($data['title']) ? trim($data['title']) : '';
        $type = isset($data['type']) ? trim($data['type']) : '';
        $image_url = isset($data['image_url']) ? trim($data['image_url']) : null;
        $file_url = isset($data['file_url']) ? trim($data['file_url']) : null;
        $issue_date = isset($data['issue_date']) ? trim($data['issue_date']) : null;

        if (empty($title) || empty($type)) {
            http_response_code(400);
            echo json_encode(["error" => "Title and Type are required."]);
            exit();
        }

        $stmt = $pdo->prepare("INSERT INTO certificates (title, type, image_url, file_url, issue_date) VALUES (?, ?, ?, ?, ?)");
        $stmt->execute([$title, $type, $image_url, $file_url, $issue_date]);
        $cert_id = $pdo->lastInsertId();

        echo json_encode(["success" => true, "certificate" => [
            "id" => $cert_id,
            "title" => $title,
            "type" => $type,
            "image_url" => $image_url,
            "file_url" => $file_url,
            "issue_date" => $issue_date
        ]]);
    } elseif ($action === 'update') {
        $id = isset($_GET['id']) ? trim($_GET['id']) : '';
        if (empty($id)) {
            http_response_code(400);
            echo json_encode(["error" => "Certificate ID is required for updates."]);
            exit();
        }

        $stmt = $pdo->prepare("SELECT * FROM certificates WHERE id = ?");
        $stmt->execute([$id]);
        $cert = $find = $stmt->fetch();
        if (!$cert) {
            http_response_code(404);
            echo json_encode(["error" => "Certificate not found."]);
            exit();
        }

        $title = isset($data['title']) ? trim($data['title']) : $cert['title'];
        $type = isset($data['type']) ? trim($data['type']) : $cert['type'];
        $image_url = isset($data['image_url']) ? trim($data['image_url']) : $cert['image_url'];
        $file_url = isset($data['file_url']) ? trim($data['file_url']) : $cert['file_url'];
        $issue_date = isset($data['issue_date']) ? trim($data['issue_date']) : $cert['issue_date'];

        $up = $pdo->prepare("UPDATE certificates SET title = ?, type = ?, image_url = ?, file_url = ?, issue_date = ? WHERE id = ?");
        $up->execute([$title, $type, $image_url, $file_url, $issue_date, $id]);

        echo json_encode(["success" => true]);
    }
} elseif ($method === 'DELETE') {
    verify_admin_session();
    $id = isset($_GET['id']) ? trim($_GET['id']) : '';

    if (empty($id)) {
        http_response_code(400);
        echo json_encode(["error" => "Certificate ID is required for deletion."]);
        exit();
    }

    $stmt = $pdo->prepare("DELETE FROM certificates WHERE id = ?");
    $stmt->execute([$id]);
    echo json_encode(["success" => true]);
} else {
    http_response_code(405);
    echo json_encode(["error" => "Method not allowed."]);
}
