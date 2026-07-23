<?php
// api/upload_image.php
require_once __DIR__ . '/database.php';
verify_admin_session();

$data = get_request_data();
$fileName = isset($data['fileName']) ? trim($data['fileName']) : (isset($data['name']) ? trim($data['name']) : '');
$fileContent = isset($data['fileContent']) ? trim($data['fileContent']) : (isset($data['data']) ? trim($data['data']) : '');

if (empty($fileContent)) {
    http_response_code(400);
    echo json_encode(["error" => "File content (base64) is required."]);
    exit();
}

if (empty($fileName)) {
    $fileName = 'image_' . time() . '.png';
}

// Clean filename
$safeName = time() . '_' . preg_replace('/[^a-zA-Z0-9.\-_]/', '', $fileName);

// Create upload subdirectories if they don't exist
$uploadDirs = [
    'products',
    'certificates',
    'slider',
    'career'
];

$targetSubdir = 'products'; // default
foreach ($uploadDirs as $dir) {
    if (stripos($fileName, $dir) !== false) {
        $targetSubdir = $dir;
        break;
    }
}

$dirPath = __DIR__ . '/uploads/' . $targetSubdir;
if (!file_exists($dirPath)) {
    mkdir($dirPath, 0755, true);
}

// Decode base64 file content
$base64Data = preg_replace('/^data:[^;]+;base64,/', '', $fileContent);
$binaryData = base64_decode($base64Data);

if ($binaryData === false) {
    http_response_code(400);
    echo json_encode(["error" => "Invalid base64 payload."]);
    exit();
}

$filePath = $dirPath . '/' . $safeName;
if (file_put_contents($filePath, $binaryData)) {
    $webPath = '/api/uploads/' . $targetSubdir . '/' . $safeName;
    echo json_encode(["success" => true, "file_url" => $webPath, "url" => $webPath]);
} else {
    http_response_code(500);
    echo json_encode(["error" => "Failed to save file to server."]);
}
