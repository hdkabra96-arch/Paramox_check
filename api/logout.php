<?php
// api/logout.php
require_once __DIR__ . '/database.php';

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}
unset($_SESSION['admin_user']);
session_destroy();

echo json_encode(["success" => true, "message" => "Admin session successfully terminated."]);
