<?php
// api/careers.php
require_once __DIR__ . '/database.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    verify_admin_session();
    $stmt = $pdo->query("SELECT * FROM career_applications ORDER BY id DESC");
    echo json_encode($stmt->fetchAll());
} elseif ($method === 'POST') {
    $data = get_request_data();
    
    $name = isset($data['name']) ? trim($data['name']) : '';
    $email = isset($data['email']) ? trim($data['email']) : '';
    $phone = isset($data['phone']) ? trim($data['phone']) : null;
    $position = isset($data['position']) ? trim($data['position']) : '';
    $resume_url = isset($data['resume_url']) ? trim($data['resume_url']) : '';
    $message = isset($data['message']) ? trim($data['message']) : null;

    if (empty($name) || empty($email) || empty($position) || empty($resume_url)) {
        http_response_code(400);
        echo json_encode(["error" => "Name, email, position, and resume are required."]);
        exit();
    }

    $stmt = $pdo->prepare("INSERT INTO career_applications (name, email, phone, position, resume_url, message) VALUES (?, ?, ?, ?, ?, ?)");
    $stmt->execute([$name, $email, $phone, $position, $resume_url, $message]);

    echo json_encode(["success" => true]);
} else {
    http_response_code(405);
    echo json_encode(["error" => "Method not allowed."]);
}
