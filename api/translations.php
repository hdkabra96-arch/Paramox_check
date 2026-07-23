<?php
// api/translations.php
require_once __DIR__ . '/database.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $stmt = $pdo->query("SELECT * FROM translations");
    $list = $stmt->fetchAll();
    
    // Format output as expected by frontend:
    // { "languages": [{"code": "en", "name": "English"}, {"code": "hi", "name": "Hindi"}], "translations": [...] }
    echo json_encode([
        "languages" => [
            ["code" => "en", "name" => "English"],
            ["code" => "hi", "name" => "Hindi"]
        ],
        "translations" => $list
    ]);
} elseif ($method === 'POST') {
    verify_admin_session();
    $data = get_request_data();
    
    // Handle single or bulk updates
    if (isset($data['translations']) && is_array($data['translations'])) {
        // Bulk update
        foreach ($data['translations'] as $t) {
            $key = isset($t['trans_key']) ? trim($t['trans_key']) : (isset($t['key']) ? trim($t['key']) : '');
            $en = isset($t['en']) ? trim($t['en']) : '';
            $hi = isset($t['hi']) ? trim($t['hi']) : '';

            if (!empty($key)) {
                $stmt = $pdo->prepare("INSERT INTO translations (trans_key, en, hi) VALUES (?, ?, ?) 
                    ON DUPLICATE KEY UPDATE en = VALUES(en), hi = VALUES(hi)");
                $stmt->execute([$key, $en, $hi]);
            }
        }
    } else {
        // Single update/create
        $key = isset($data['trans_key']) ? trim($data['trans_key']) : (isset($data['key']) ? trim($data['key']) : '');
        $en = isset($data['en']) ? trim($data['en']) : '';
        $hi = isset($data['hi']) ? trim($data['hi']) : '';

        if (empty($key)) {
            http_response_code(400);
            echo json_encode(["error" => "Translation key is required."]);
            exit();
        }

        $stmt = $pdo->prepare("INSERT INTO translations (trans_key, en, hi) VALUES (?, ?, ?) 
            ON DUPLICATE KEY UPDATE en = VALUES(en), hi = VALUES(hi)");
        $stmt->execute([$key, $en, $hi]);
    }

    echo json_encode(["success" => true]);
} else {
    http_response_code(405);
    echo json_encode(["error" => "Method not allowed."]);
}
