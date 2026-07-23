<?php
// api/upload_pdf.php
require_once __DIR__ . '/database.php';

// Allow public upload for career resumes, but require admin session for product PDFs/brochures
$data = get_request_data();
$fileName = isset($data['fileName']) ? trim($data['fileName']) : (isset($data['name']) ? trim($data['name']) : '');
$fileContent = isset($data['fileContent']) ? trim($data['fileContent']) : (isset($data['data']) ? trim($data['data']) : '');

if (empty($fileContent)) {
    http_response_code(400);
    echo json_encode(["error" => "File content (base64) is required."]);
    exit();
}

if (empty($fileName)) {
    $fileName = 'document_' . time() . '.pdf';
}

$is_career = (stripos($fileName, 'resume') !== false || stripos($fileName, 'career') !== false);
if (!$is_career) {
    verify_admin_session();
}

$safeName = time() . '_' . preg_replace('/[^a-zA-Z0-9.\-_]/', '', $fileName);

$targetSubdir = $is_career ? 'career' : 'pdf';
$dirPath = __DIR__ . '/uploads/' . $targetSubdir;

if (!file_exists($dirPath)) {
    mkdir($dirPath, 0755, true);
}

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
