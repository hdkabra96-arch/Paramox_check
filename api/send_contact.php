<?php
// api/send_contact.php
require_once __DIR__ . '/database.php';

$data = get_request_data();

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
