<?php
// api/inquiries.php
require_once __DIR__ . '/database.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    verify_admin_session();
    
    $leads = $pdo->query("SELECT * FROM contact_leads ORDER BY id DESC")->fetchAll();
    $quotes = $pdo->query("SELECT * FROM quote_requests ORDER BY id DESC")->fetchAll();
    $careers = $pdo->query("SELECT * FROM career_applications ORDER BY id DESC")->fetchAll();

    echo json_encode([
        "contact_leads" => $leads,
        "quote_requests" => $quotes,
        "career_applications" => $careers
    ]);
} elseif ($method === 'POST') {
    $data = get_request_data();
    $type = isset($_GET['type']) ? trim($_GET['type']) : 'contact';

    if ($type === 'contact') {
        $name = isset($data['name']) ? trim($data['name']) : '';
        $email = isset($data['email']) ? trim($data['email']) : '';
        $phone = isset($data['phone']) ? trim($data['phone']) : null;
        $subject = isset($data['subject']) ? trim($data['subject']) : 'General Inquiry';
        $message = isset($data['message']) ? trim($data['message']) : '';

        if (empty($name) || empty($email) || empty($message)) {
            http_response_code(400);
            echo json_encode(["error" => "Name, email, and message are required."]);
            exit();
        }

        $stmt = $pdo->prepare("INSERT INTO contact_leads (name, email, phone, subject, message) VALUES (?, ?, ?, ?, ?)");
        $stmt->execute([$name, $email, $phone, $subject, $message]);
        
        echo json_encode(["success" => true]);
    } elseif ($type === 'quote') {
        $name = isset($data['name']) ? trim($data['name']) : '';
        $email = isset($data['email']) ? trim($data['email']) : '';
        $phone = isset($data['phone']) ? trim($data['phone']) : null;
        $product_name = isset($data['product_name']) ? trim($data['product_name']) : '';
        $quantity = isset($data['quantity']) ? trim($data['quantity']) : null;
        $message = isset($data['message']) ? trim($data['message']) : null;

        if (empty($name) || empty($email) || empty($product_name)) {
            http_response_code(400);
            echo json_encode(["error" => "Name, email, and product name are required."]);
            exit();
        }

        $stmt = $pdo->prepare("INSERT INTO quote_requests (name, email, phone, product_name, quantity, message) VALUES (?, ?, ?, ?, ?, ?)");
        $stmt->execute([$name, $email, $phone, $product_name, $quantity, $message]);

        echo json_encode(["success" => true]);
    } else {
        http_response_code(400);
        echo json_encode(["error" => "Invalid inquiry type."]);
    }
} else {
    http_response_code(405);
    echo json_encode(["error" => "Method not allowed."]);
}
