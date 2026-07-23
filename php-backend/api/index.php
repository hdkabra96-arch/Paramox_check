<?php
/**
 * PARAMOX REST API Routing Hub
 * Designed with strict PDO preparedness, XSS protection, and complete DB connectivity.
 */

error_reporting(0); // Production mode
header("Content-Type: application/json; charset=UTF-8");

// Load Configuration setup
$config_path = dirname(__DIR__) . '/config.php';
if (!file_exists($config_path)) {
    http_response_code(500);
    echo json_encode(["error" => "System is unconfigured. Please run install.php first."]);
    exit();
}
require_once $config_path;

// Establish database handle
try {
    $db = new PDO(
        "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=utf8mb4",
        DB_USER,
        DB_PASS,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::MYSQL_ATTR_INIT_COMMAND => "SET NAMES utf8mb4"
        ]
    );
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["error" => "Database connection failed: " . $e->getMessage()]);
    exit();
}

// Extract Request Parameters
$method = $_SERVER['REQUEST_METHOD'];
$request_uri = $_SERVER['REQUEST_URI'];
$script_name = $_SERVER['SCRIPT_NAME'];

// Extract clean relative API route (e.g. /products, /contact)
$api_base = str_replace('index.php', '', $script_name);
$route = '/' . trim(str_replace($api_base, '', strtok($request_uri, '?')), '/');

// XSS Sanitizer helper
function sanitize_input($data) {
    if (is_array($data)) {
        return array_map('sanitize_input', $data);
    }
    return htmlspecialchars(trim($data), ENT_QUOTES, 'UTF-8');
}

// Retrieve raw request body input (JSON)
$raw_input = file_get_contents('php://input');
$input_data = [];
if (!empty($raw_input)) {
    $decoded = json_decode($raw_input, true);
    if (is_array($decoded)) {
        $input_data = sanitize_input($decoded);
    }
}

// Log admin action tracking
function log_activity($db, $email, $action, $details) {
    $stmt = $db->prepare("INSERT INTO `activity_logs` (`user_email`, `action`, `details`) VALUES (?, ?, ?)");
    $stmt->execute([$email, $action, $details]);
}

// ----------------------------------------------------
// ROUTING RULES
// ----------------------------------------------------

switch (true) {
    // 1. GET Global Settings
    case ($route === '/settings' && $method === 'GET'):
        $stmt = $db->query("SELECT * FROM `settings`");
        $results = $stmt->fetchAll();
        $settings = [];
        foreach ($results as $r) {
            $settings[$r['setting_key']] = $r['setting_value'];
        }
        echo json_encode($settings);
        break;

    // 2. GET SEOPages info
    case ($route === '/seopages' && $method === 'GET'):
        $stmt = $db->query("SELECT * FROM `seo_pages`");
        echo json_encode($stmt->fetchAll());
        break;

    // 3. GET product categories
    case ($route === '/categories' && $method === 'GET'):
        $stmt = $db->query("SELECT * FROM `product_categories` ORDER BY `name` ASC");
        echo json_encode($stmt->fetchAll());
        break;

    // 4. GET Products list (supports optional ?category=X and ?search=Y)
    case ($route === '/products' && $method === 'GET'):
        $category = $_GET['category'] ?? null;
        $search = $_GET['search'] ?? null;
        
        $sql = "SELECT p.*, c.name AS category_name FROM `products` p 
                JOIN `product_categories` c ON p.category_id = c.id WHERE 1=1";
        $params = [];

        if ($category) {
            $sql .= " AND (c.slug = ? OR c.name = ?)";
            $params[] = $category;
            $params[] = $category;
        }
        if ($search) {
            $sql .= " AND (p.name LIKE ? OR p.short_description LIKE ? OR p.full_description LIKE ?)";
            $like_term = "%$search%";
            $params[] = $like_term;
            $params[] = $like_term;
            $params[] = $like_term;
        }

        $sql .= " ORDER BY p.id DESC";
        $stmt = $db->prepare($sql);
        $stmt->execute($params);
        $products = $stmt->fetchAll();

        // Stitch image and specifications lists
        foreach ($products as &$p) {
            // Get images
            $img_stmt = $db->prepare("SELECT `image_url` FROM `product_images` WHERE `product_id` = ?");
            $img_stmt->execute([$p['id']]);
            $p['images'] = array_column($img_stmt->fetchAll(), 'image_url');

            // Get specs
            $spec_stmt = $db->prepare("SELECT `param_name`, `param_value` FROM `product_specifications` WHERE `product_id` = ?");
            $spec_stmt->execute([$p['id']]);
            $p['technical_specifications'] = $spec_stmt->fetchAll();

            $p['applications'] = json_decode($p['applications'], true) ?: [];
            $p['benefits'] = json_decode($p['benefits'], true) ?: [];
            $p['packaging_sizes'] = array_map('trim', explode(',', $p['packaging_sizes']));
        }
        echo json_encode($products);
        break;

    // 5. GET single product by slug
    case (preg_match('/^\/product\/([a-zA-Z0-9\-_]+)$/', $route, $matches) && $method === 'GET'):
        $slug = $matches[1];
        
        $stmt = $db->prepare("SELECT p.*, c.name AS category_name FROM `products` p JOIN `product_categories` c ON p.category_id = c.id WHERE p.slug = ?");
        $stmt->execute([$slug]);
        $product = $stmt->fetch();

        if (!$product) {
            http_response_code(404);
            echo json_encode(["error" => "Product not found"]);
            break;
        }

        // Fetch multiple images
        $img_stmt = $db->prepare("SELECT `image_url` FROM `product_images` WHERE `product_id` = ?");
        $img_stmt->execute([$product['id']]);
        $product['images'] = array_column($img_stmt->fetchAll(), 'image_url');

        // Fetch technical specs
        $spec_stmt = $db->prepare("SELECT `param_name`, `param_value` FROM `product_specifications` WHERE `product_id` = ?");
        $spec_stmt->execute([$product['id']]);
        $product['technical_specifications'] = $spec_stmt->fetchAll();

        $product['applications'] = json_decode($product['applications'], true) ?: [];
        $product['benefits'] = json_decode($product['benefits'], true) ?: [];
        $product['packaging_sizes'] = array_map('trim', explode(',', $product['packaging_sizes']));

        // Retrieve 3 related products
        $rel_stmt = $db->prepare("SELECT id, name, slug, short_description FROM `products` WHERE category_id = ? AND id != ? LIMIT 3");
        $rel_stmt->execute([$product['category_id'], $product['id']]);
        $related = $rel_stmt->fetchAll();

        echo json_encode([
            "product" => $product,
            "related" => $related
        ]);
        break;

    // 6. GET blogs
    case ($route === '/blogs' && $method === 'GET'):
        $sql = "SELECT b.*, c.name AS category_name FROM `blogs` b JOIN `blog_categories` c ON b.category_id = c.id ORDER BY b.id DESC";
        $stmt = $db->query($sql);
        echo json_encode($stmt->fetchAll());
        break;

    // 7. GET specific blog by slug
    case (preg_match('/^\/blog\/([a-zA-Z0-9\-_]+)$/', $route, $matches) && $method === 'GET'):
        $slug = $matches[1];
        $stmt = $db->prepare("SELECT b.*, c.name AS category_name FROM `blogs` b JOIN `blog_categories` c ON b.category_id = c.id WHERE b.slug = ?");
        $stmt->execute([$slug]);
        $blog = $stmt->fetch();
        if (!$blog) {
            http_response_code(404);
            echo json_encode(["error" => "Blog article not found"]);
            break;
        }
        echo json_encode($blog);
        break;

    // 8. GET languages & translations listing
    case ($route === '/languages' && $method === 'GET'):
        $lang_stmt = $db->query("SELECT * FROM `languages`");
        $trans_stmt = $db->query("SELECT * FROM `translations`");
        echo json_encode([
            "languages" => $lang_stmt->fetchAll(),
            "translations" => $trans_stmt->fetchAll()
        ]);
        break;

    // 9. POST Contact Lead submission
    case ($route === '/contact' && $method === 'POST'):
        $name = $input_data['name'] ?? '';
        $email = $input_data['email'] ?? '';
        $phone = $input_data['phone'] ?? '';
        $subject = $input_data['subject'] ?? 'Website Inquiry';
        $message = $input_data['message'] ?? '';

        if (empty($name) || empty($email) || empty($message)) {
            http_response_code(400);
            echo json_encode(["error" => "Name, Email, and Message are mandatory parameters."]);
            break;
        }

        $stmt = $db->prepare("INSERT INTO `contact_leads` (`name`, `email`, `phone`, `subject`, `message`) VALUES (?, ?, ?, ?, ?)");
        $stmt->execute([$name, $email, $phone, $subject, $message]);
        
        echo json_encode(["success" => true, "message" => "Contact registered successfully in MySQL database."]);
        break;

    // 10. POST Quote Request submission
    case ($route === '/quote-request' && $method === 'POST'):
        $name = $input_data['name'] ?? '';
        $email = $input_data['email'] ?? '';
        $phone = $input_data['phone'] ?? '';
        $product_name = $input_data['product_name'] ?? '';
        $quantity = $input_data['quantity'] ?? '';
        $message = $input_data['message'] ?? '';

        if (empty($name) || empty($email) || empty($product_name)) {
            http_response_code(400);
            echo json_encode(["error" => "Name, Email, and Product fields are mandatory."]);
            break;
        }

        $stmt = $db->prepare("INSERT INTO `quote_requests` (`name`, `email`, `phone`, `product_name`, `quantity`, `message`) VALUES (?, ?, ?, ?, ?, ?)");
        $stmt->execute([$name, $email, $phone, $product_name, $quantity, $message]);

        echo json_encode(["success" => true, "message" => "Quote request submission registered inside database."]);
        break;

    // 11. POST Dealer Inquiry submission
    case ($route === '/dealer-inquiry' && $method === 'POST'):
        $company_name = $input_data['company_name'] ?? '';
        $contact_person = $input_data['contact_person'] ?? '';
        $mobile_number = $input_data['mobile_number'] ?? '';
        $email = $input_data['email'] ?? '';
        $state = $input_data['state'] ?? '';
        $city = $input_data['city'] ?? '';
        $business_type = $input_data['business_type'] ?? '';
        $annual_volume = $input_data['annual_volume'] ?? '';
        $message = $input_data['message'] ?? '';

        if (empty($company_name) || empty($contact_person) || empty($mobile_number) || empty($email)) {
             http_response_code(400);
             echo json_encode(["error" => "Please fill out Company, Contact Person, Phone, and Email."]);
             break;
        }

        $stmt = $db->prepare("INSERT INTO `dealer_requests` (`company_name`, `contact_person`, `mobile_number`, `email`, `state`, `city`, `business_type`, `annual_volume`, `message`) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)");
        $stmt->execute([$company_name, $contact_person, $mobile_number, $email, $state, $city, $business_type, $annual_volume, $message]);

        echo json_encode(["success" => true, "message" => "Dealer inquiry registered successfully inside DB."]);
        break;

    // 12. POST Career Application with resume URL
    case ($route === '/career-apply' && $method === 'POST'):
        $name = $input_data['name'] ?? '';
        $email = $input_data['email'] ?? '';
        $phone = $input_data['phone'] ?? '';
        $position = $input_data['position'] ?? '';
        $resume_url = $input_data['resume_url'] ?? '';
        $message = $input_data['message'] ?? '';

        if (empty($name) || empty($email) || empty($position) || empty($resume_url)) {
            http_response_code(400);
            echo json_encode(["error" => "Incomplete details. Resume upload is required."]);
            break;
        }

        $stmt = $db->prepare("INSERT INTO `career_applications` (`name`, `email`, `phone`, `position`, `resume_url`, `message`) VALUES (?, ?, ?, ?, ?, ?)");
        $stmt->execute([$name, $email, $phone, $position, $resume_url, $message]);

        echo json_encode(["success" => true, "message" => "Employment application filed."]);
        break;

    // 13. POST Newsletter Subscription
    case ($route === '/newsletter' && $method === 'POST'):
        $email = $input_data['email'] ?? '';
        if (empty($email)) {
            http_response_code(400);
            echo json_encode(["error" => "Email parameter missing."]);
            break;
        }
        try {
            $stmt = $db->prepare("INSERT INTO `newsletter_subscribers` (`email`) VALUES (?)");
            $stmt->execute([$email]);
            echo json_encode(["success" => true, "message" => "Subscription logged successfully."]);
        } catch (PDOException $e) {
            // handle duplicate
            echo json_encode(["success" => true, "message" => "Already subscribed. Welcome back!"]);
        }
        break;

    // 14. ADMIN: Session Login
    case ($route === '/admin/login' && $method === 'POST'):
        $username = $input_data['username'] ?? '';
        $password = $input_data['password'] ?? '';

        $stmt = $db->prepare("SELECT u.*, r.name AS role_name FROM `users` u JOIN `roles` r ON u.role_id = r.id WHERE u.username = ?");
        $stmt->execute([$username]);
        $user = $stmt->fetch();

        if ($user && password_verify($password, $user['password'])) {
            log_activity($db, $username, "Admin Login", "Administrator successfully logged in via Hostinger REST gateway.");
            echo json_encode([
                "success" => true, 
                "user" => [
                    "id" => $user['id'],
                    "username" => $user['username'],
                    "email" => $user['email'],
                    "role" => $user['role_name']
                ]
            ]);
        } else {
            http_response_code(401);
            echo json_encode(["error" => "Invalid administrator credentials."]);
        }
        break;

    // --------------------------------------------------
    // ADMIN PRIVILEGED OPERATIONS (CRUD endpoints)
    // --------------------------------------------------

    // Admin products additions
    case ($route === '/admin/products' && $method === 'POST'):
        $name = $input_data['name'] ?? '';
        $slug = $input_data['slug'] ?? '';
        $category_id = $input_data['category_id'] ?? 1;
        $short_desc = $input_data['short_description'] ?? '';
        $full_desc = $input_data['full_description'] ?? '';
        $apps = json_encode($input_data['applications'] ?? []);
        $benefits = json_encode($input_data['benefits'] ?? []);
        $pack = $input_data['packaging_sizes'] ?? '';
        $brochure = $input_data['brochure_pdf'] ?? '';
        $msds = $input_data['msds_pdf'] ?? '';
        $datasheet = $input_data['datasheet_pdf'] ?? '';
        $seo_t = $input_data['seo_title'] ?? '';
        $seo_d = $input_data['seo_description'] ?? '';

        $stmt = $db->prepare("INSERT INTO `products` (`name`, `slug`, `category_id`, `short_description`, `full_description`, `applications`, `benefits`, `packaging_sizes`, `brochure_pdf`, `msds_pdf`, `datasheet_pdf`, `seo_title`, `seo_description`) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
        $stmt->execute([$name, $slug, $category_id, $short_desc, $full_desc, $apps, $benefits, $pack, $brochure, $msds, $datasheet, $seo_t, $seo_d]);
        $product_id = $db->lastInsertId();

        // Save specifications and images if passed
        if (isset($input_data['technical_specifications']) && is_array($input_data['technical_specifications'])) {
            foreach ($input_data['technical_specifications'] as $spec) {
                $p_stmt = $db->prepare("INSERT INTO `product_specifications` (`product_id`, `param_name`, `param_value`) VALUES (?, ?, ?)");
                $p_stmt->execute([$product_id, $spec['param_name'], $spec['param_value']]);
            }
        }
        if (isset($input_data['images']) && is_array($input_data['images'])) {
            foreach ($input_data['images'] as $img) {
                $i_stmt = $db->prepare("INSERT INTO `product_images` (`product_id`, `image_url`) VALUES (?, ?)");
                $i_stmt->execute([$product_id, $img]);
            }
        }

        log_activity($db, 'admin', 'Create Product', "Created product catalog item manually in MySQL: $name");
        echo json_encode(["success" => true, "product_id" => $product_id]);
        break;

    // View admin submissions aggregate
    case ($route === '/admin/submissions' && $method === 'GET'):
        $leads = $db->query("SELECT * FROM `contact_leads` ORDER BY id DESC")->fetchAll();
        $quotes = $db->query("SELECT * FROM `quote_requests` ORDER BY id DESC")->fetchAll();
        $dealers = $db->query("SELECT * FROM `dealer_requests` ORDER BY id DESC")->fetchAll();
        $careers = $db->query("SELECT * FROM `career_applications` ORDER BY id DESC")->fetchAll();
        $subscribers = $db->query("SELECT * FROM `newsletter_subscribers` ORDER BY id DESC")->fetchAll();
        $logs = $db->query("SELECT * FROM `activity_logs` ORDER BY id DESC LIMIT 50")->fetchAll();

        echo json_encode([
            "contact_leads" => $leads,
            "quote_requests" => $quotes,
            "dealer_requests" => $dealers,
            "career_applications" => $careers,
            "newsletter_subscribers" => $subscribers,
            "activity_logs" => $logs,
            "analytics" => [
                "whatsapp_count" => 0,
                "call_count" => 0,
                "quote_count" => count($quotes),
                "forms_count" => count($leads) + count($quotes) + count($dealers) + count($careers)
            ]
        ]);
        break;

    default:
        http_response_code(404);
        echo json_encode(["error" => "Requested Hostinger API endpoint $route [ $method ] is not configured."]);
        break;
}
