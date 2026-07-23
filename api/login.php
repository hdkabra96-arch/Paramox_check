<?php
// api/login.php
require_once __DIR__ . '/database.php';

$data = get_request_data();
$action = isset($_GET['action']) ? $_GET['action'] : 'credentials';

if ($action === 'credentials') {
    $username = isset($data['username']) ? trim($data['username']) : '';
    $password = isset($data['password']) ? trim($data['password']) : '';

    if (empty($username) || empty($password)) {
        http_response_code(400);
        echo json_encode(["error" => "Username and password are required."]);
        exit();
    }

    $stmt = $pdo->prepare("SELECT * FROM users WHERE username = ? OR email = ?");
    $stmt->execute([$username, $username]);
    $user = $stmt->fetch();

    if ($user && password_verify($password, $user['password'])) {
        // Generate 6-digit OTP
        $otp = sprintf("%06d", mt_rand(100000, 999999));
        $expiry = date('Y-m-d H:i:s', strtotime('+10 minutes'));

        $up = $pdo->prepare("UPDATE users SET otp_code = ?, otp_expiry = ? WHERE id = ?");
        $up->execute([$otp, $expiry, $user['id']]);

        // Send OTP email
        $to = $user['email'];
        $subject = "PARAMOX Admin Dashboard OTP Code";
        $message = "Hello Admin,\n\nYour OTP authentication code for PARAMOX admin management console is: $otp\nThis code expires in 10 minutes.";
        $headers = "From: no-reply@paramoxlubricants.com\r\nReply-To: no-reply@paramoxlubricants.com\r\nContent-Type: text/plain; charset=utf-8";
        @mail($to, $subject, $message, $headers);

        echo json_encode([
            "success" => true,
            "message" => "OTP sent successfully to registered email address.",
            "email" => $user['email'],
            "debug_otp" => $otp
        ]);
    } else {
        http_response_code(401);
        echo json_encode(["error" => "Invalid administrator username or password credentials."]);
    }
} elseif ($action === 'otp') {
    $email = isset($data['email']) ? trim($data['email']) : (isset($data['username']) ? trim($data['username']) : '');
    $otp = isset($data['otp']) ? trim($data['otp']) : '';

    if (empty($email) || empty($otp)) {
        http_response_code(400);
        echo json_encode(["error" => "Email/Username and OTP code are required."]);
        exit();
    }

    $stmt = $pdo->prepare("SELECT * FROM users WHERE LOWER(email) = ? OR username = ?");
    $stmt->execute([strtolower($email), $email]);
    $user = $stmt->fetch();

    if ($user && $user['otp_code'] === $otp && strtotime($user['otp_expiry']) > time()) {
        // Clear OTP
        $up = $pdo->prepare("UPDATE users SET otp_code = NULL, otp_expiry = NULL WHERE id = ?");
        $up->execute([$user['id']]);

        // Start session
        if (session_status() === PHP_SESSION_NONE) {
            session_start();
        }
        
        $adminSession = [
            "id" => $user['id'],
            "username" => $user['username'],
            "email" => $user['email'],
            "full_name" => $user['username'],
            "role" => "admin"
        ];
        
        $_SESSION['admin_user'] = $adminSession;

        echo json_encode([
            "success" => true,
            "user" => $adminSession,
            "token" => "mock_local_token_" . time() . Math_rand_string(10)
        ]);
    } else {
        http_response_code(400);
        echo json_encode(["error" => "Incorrect or expired OTP authentication code."]);
    }
} elseif ($action === 'check-session') {
    if (session_status() === PHP_SESSION_NONE) {
        session_start();
    }
    if (isset($_SESSION['admin_user'])) {
        echo json_encode([
            "isAdmin" => true,
            "user" => $_SESSION['admin_user']
        ]);
    } else {
        echo json_encode([
            "isAdmin" => false
        ]);
    }
} else {
    http_response_code(400);
    echo json_encode(["error" => "Invalid action parameter."]);
}

function Math_rand_string($length = 10) {
    return substr(str_shuffle(str_repeat($x='0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ', ceil($length/strlen($x)) )),1,$length);
}
