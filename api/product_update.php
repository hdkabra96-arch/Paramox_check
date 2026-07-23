<?php
// api/product_update.php
require_once __DIR__ . '/database.php';
verify_admin_session();

$data = get_request_data();
$id = isset($_GET['id']) ? trim($_GET['id']) : (isset($data['id']) ? trim($data['id']) : '');

if (empty($id)) {
    http_response_code(400);
    echo json_encode(["error" => "Product ID is required for updates."]);
    exit();
}

// Find existing product
$find_stmt = $pdo->prepare("SELECT * FROM products WHERE id = ?");
$find_stmt->execute([$id]);
$product = $find_stmt->fetch();

if (!$product) {
    http_response_code(404);
    echo json_encode(["error" => "Product not found."]);
    exit();
}

$name = isset($data['name']) ? trim($data['name']) : $product['name'];
$slug = isset($data['slug']) ? trim($data['slug']) : $product['slug'];
if (empty($slug) && !empty($name)) {
    $slug = strtolower(preg_replace('/[^a-zA-Z0-9]+/', '-', $name));
    $slug = trim($slug, '-');
}

// Generate unique slug (excluding this product)
$finalSlug = $slug;
$counter = 1;
while (true) {
    $stmt = $pdo->prepare("SELECT id FROM products WHERE slug = ? AND id != ?");
    $stmt->execute([$finalSlug, $id]);
    if ($stmt->fetch()) {
        $finalSlug = $slug . '-' . $counter;
        $counter++;
    } else {
        break;
    }
}

// Resolve category ID from category name or slug
$category_name = isset($data['category']) ? trim($data['category']) : '';
if (!empty($category_name)) {
    $cat_stmt = $pdo->prepare("SELECT id FROM product_categories WHERE name = ? OR slug = ?");
    $cat_stmt->execute([$category_name, $category_name]);
    $cat = $cat_stmt->fetch();
    $category_id = $cat ? $cat['id'] : $product['category_id'];
} else {
    $category_id = $product['category_id'];
}

$short_description = isset($data['short_description']) ? trim($data['short_description']) : $product['short_description'];
$full_description = isset($data['full_description']) ? trim($data['full_description']) : $product['full_description'];
$packaging_sizes = isset($data['packaging_sizes']) ? (is_array($data['packaging_sizes']) ? implode(', ', $data['packaging_sizes']) : trim($data['packaging_sizes'])) : $product['packaging_sizes'];
$brochure_pdf = isset($data['brochure_pdf']) ? trim($data['brochure_pdf']) : $product['brochure_pdf'];
$msds_pdf = isset($data['msds_pdf']) ? trim($data['msds_pdf']) : $product['msds_pdf'];
$datasheet_pdf = isset($data['datasheet_pdf']) ? trim($data['datasheet_pdf']) : $product['datasheet_pdf'];
$seo_title = isset($data['seo_title']) ? trim($data['seo_title']) : $product['seo_title'];
$seo_description = isset($data['seo_description']) ? trim($data['seo_description']) : $product['seo_description'];

$grade = isset($data['grade']) ? trim($data['grade']) : $product['grade'];
$api_standard = isset($data['api_standard']) ? trim($data['api_standard']) : $product['api_standard'];
$jaso_standard = isset($data['jaso_standard']) ? trim($data['jaso_standard']) : $product['jaso_standard'];
$subcategory = isset($data['subcategory']) ? trim($data['subcategory']) : $product['subcategory'];

$applications = isset($data['applications']) ? json_encode($data['applications']) : $product['applications'];
$benefits = isset($data['benefits']) ? json_encode($data['benefits']) : $product['benefits'];
$advantages = isset($data['advantages']) ? json_encode($data['advantages']) : $product['advantages'];
$certifications = isset($data['certifications']) ? (is_array($data['certifications']) ? implode(', ', $data['certifications']) : trim($data['certifications'])) : $product['certifications'];
$safety_information = isset($data['safety_information']) ? trim($data['safety_information']) : $product['safety_information'];

$status = isset($data['status']) ? trim($data['status']) : $product['status'];
$is_featured = isset($data['is_featured']) ? (bool)$data['is_featured'] : (bool)$product['is_featured'];
$is_new = isset($data['is_new']) ? (bool)$data['is_new'] : (bool)$product['is_new'];
$display_order = isset($data['display_order']) ? (int)$data['display_order'] : (int)$product['display_order'];

$stmt = $pdo->prepare("UPDATE products SET
    name = ?, slug = ?, category_id = ?, short_description = ?, full_description = ?, packaging_sizes = ?,
    brochure_pdf = ?, msds_pdf = ?, datasheet_pdf = ?, seo_title = ?, seo_description = ?,
    grade = ?, api_standard = ?, jaso_standard = ?, subcategory = ?, applications = ?, benefits = ?, advantages = ?,
    certifications = ?, safety_information = ?, status = ?, is_featured = ?, is_new = ?, display_order = ?
WHERE id = ?");

$stmt->execute([
    $name, $finalSlug, $category_id, $short_description, $full_description, $packaging_sizes,
    $brochure_pdf, $msds_pdf, $datasheet_pdf, $seo_title, $seo_description,
    $grade, $api_standard, $jaso_standard, $subcategory, $applications, $benefits, $advantages,
    $certifications, $safety_information, $status, $is_featured ? 1 : 0, $is_new ? 1 : 0, $display_order,
    $id
]);

// Handle multiple images (re-insert)
if (isset($data['images']) && is_array($data['images'])) {
    $del = $pdo->prepare("DELETE FROM product_images WHERE product_id = ?");
    $del->execute([$id]);

    foreach ($data['images'] as $img_url) {
        if (!empty($img_url)) {
            $img_stmt = $pdo->prepare("INSERT INTO product_images (product_id, image_url) VALUES (?, ?)");
            $img_stmt->execute([$id, $img_url]);
        }
    }
}

// Handle typical properties (technical specifications) (re-insert)
if (isset($data['technical_specifications']) && is_array($data['technical_specifications'])) {
    $del = $pdo->prepare("DELETE FROM product_typical_properties WHERE product_id = ?");
    $del->execute([$id]);

    foreach ($data['technical_specifications'] as $spec) {
        $param = isset($spec['parameter']) ? trim($spec['parameter']) : (isset($spec['param_name']) ? trim($spec['param_name']) : '');
        $method = isset($spec['test_method']) ? trim($spec['test_method']) : '';
        $unit = isset($spec['unit']) ? trim($spec['unit']) : '';
        $val = isset($spec['value']) ? trim($spec['value']) : (isset($spec['param_value']) ? trim($spec['param_value']) : '');

        if (!empty($param)) {
            $spec_stmt = $pdo->prepare("INSERT INTO product_typical_properties (product_id, parameter, test_method, unit, value) VALUES (?, ?, ?, ?, ?)");
            $spec_stmt->execute([$id, $param, $method, $unit, $val]);
        }
    }
}

echo json_encode(["success" => true, "id" => $id, "slug" => $finalSlug]);
