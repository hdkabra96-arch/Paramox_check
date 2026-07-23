<?php
// api/settings.php
require_once __DIR__ . '/database.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $stmt = $pdo->query("SELECT * FROM settings");
    $results = $stmt->fetchAll();
    
    $settings = [];
    foreach ($results as $r) {
        $settings[$r['setting_key']] = $r['setting_value'];
    }

    // Fallback default values
    if (empty($settings)) {
        $settings = [
            "company_name" => "PARAMOX LUBRICANTS PRIVATE LIMITED",
            "whatsapp_number" => "919876543210",
            "whatsapp_default_message" => "Hello PARAMOX Team, I am interested in your products. Please share pricing and technical details.",
            "sales_number" => "919876543210",
            "support_number" => "919876543211",
            "contact_email" => "info@paramoxlubricants.com",
            "address" => "Plot No. 42, Industrial Area Phase II, GIDC, Gujarat, India",
            "facebook_url" => "https://facebook.com/paramoxlubricants",
            "linkedin_url" => "https://linkedin.com/company/paramox-lubricants",
            "footer_about_text" => "PARAMOX is an ISO 9001:2015 certified manufacturer of performance-grade industrial hydraulic fluids, gear oils, turbine formulations, transformer insulation, and extreme-pressure specialty greases.",
            "footer_copyright_text" => "All Rights Reserved.",
            "home_about_image" => "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=650",
            "about_capabilities_image" => "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=650"
        ];
    }
    
    echo json_encode($settings);
} elseif ($method === 'POST') {
    verify_admin_session();
    $data = get_request_data();
    
    foreach ($data as $key => $val) {
        $stmt = $pdo->prepare("INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) 
            ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)");
        $stmt->execute([$key, $val]);
    }
    
    echo json_encode(["success" => true]);
} else {
    http_response_code(405);
    echo json_encode(["error" => "Method not allowed."]);
}
