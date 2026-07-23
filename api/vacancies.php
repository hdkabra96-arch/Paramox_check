<?php
// api/vacancies.php
require_once __DIR__ . '/database.php';

$method = $_SERVER['REQUEST_METHOD'];

// Ensure vacancies table exists
$dbSchema = "CREATE TABLE IF NOT EXISTS `vacancies` (
  `id` int NOT NULL AUTO_INCREMENT,
  `title` varchar(150) NOT NULL,
  `department` varchar(100) NOT NULL,
  `location` varchar(100) NOT NULL,
  `experience` varchar(50) NOT NULL,
  `description` text NOT NULL,
  `requirements` text, -- JSON array
  `status` varchar(20) DEFAULT 'open',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;";
$pdo->query($dbSchema);

if ($method === 'GET') {
    $stmt = $pdo->query("SELECT * FROM vacancies ORDER BY id DESC");
    $list = $stmt->fetchAll();
    foreach ($list as &$v) {
        $v['requirements'] = json_decode($v['requirements'], true) ?: [];
    }
    echo json_encode($list);
} elseif ($method === 'POST') {
    verify_admin_session();
    $data = get_request_data();
    
    $action = isset($_GET['action']) ? $_GET['action'] : 'create';
    
    if ($action === 'create') {
        $title = isset($data['title']) ? trim($data['title']) : '';
        $department = isset($data['department']) ? trim($data['department']) : '';
        $location = isset($data['location']) ? trim($data['location']) : '';
        $experience = isset($data['experience']) ? trim($data['experience']) : '';
        $description = isset($data['description']) ? trim($data['description']) : '';
        $requirements = isset($data['requirements']) ? json_encode($data['requirements']) : '[]';

        if (empty($title) || empty($department)) {
            http_response_code(400);
            echo json_encode(["error" => "Title and department are required."]);
            exit();
        }

        $stmt = $pdo->prepare("INSERT INTO vacancies (title, department, location, experience, description, requirements) VALUES (?, ?, ?, ?, ?, ?)");
        $stmt->execute([$title, $department, $location, $experience, $description, $requirements]);
        $vac_id = $pdo->lastInsertId();

        echo json_encode(["success" => true, "vacancy" => [
            "id" => $vac_id,
            "title" => $title,
            "department" => $department,
            "location" => $location,
            "experience" => $experience,
            "description" => $description,
            "requirements" => json_decode($requirements, true)
        ]]);
    } elseif ($action === 'update') {
        $id = isset($_GET['id']) ? trim($_GET['id']) : '';
        if (empty($id)) {
            http_response_code(400);
            echo json_encode(["error" => "Vacancy ID is required for updates."]);
            exit();
        }

        $stmt = $pdo->prepare("SELECT * FROM vacancies WHERE id = ?");
        $stmt->execute([$id]);
        $vac = $stmt->fetch();
        if (!$vac) {
            http_response_code(404);
            echo json_encode(["error" => "Vacancy not found."]);
            exit();
        }

        $title = isset($data['title']) ? trim($data['title']) : $vac['title'];
        $department = isset($data['department']) ? trim($data['department']) : $vac['department'];
        $location = isset($data['location']) ? trim($data['location']) : $vac['location'];
        $experience = isset($data['experience']) ? trim($data['experience']) : $vac['experience'];
        $description = isset($data['description']) ? trim($data['description']) : $vac['description'];
        $requirements = isset($data['requirements']) ? json_encode($data['requirements']) : $vac['requirements'];

        $up = $pdo->prepare("UPDATE vacancies SET title = ?, department = ?, location = ?, experience = ?, description = ?, requirements = ? WHERE id = ?");
        $up->execute([$title, $department, $location, $experience, $description, $requirements, $id]);

        echo json_encode(["success" => true]);
    }
} elseif ($method === 'DELETE') {
    verify_admin_session();
    $id = isset($_GET['id']) ? trim($_GET['id']) : '';

    if (empty($id)) {
        http_response_code(400);
        echo json_encode(["error" => "Vacancy ID is required for deletion."]);
        exit();
    }

    $stmt = $pdo->prepare("DELETE FROM vacancies WHERE id = ?");
    $stmt->execute([$id]);
    echo json_encode(["success" => true]);
} else {
    http_response_code(405);
    echo json_encode(["error" => "Method not allowed."]);
}
