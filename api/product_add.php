<?php
// api/product_add.php
require_once __DIR__ . '/database.php';
verify_admin_session();

$data = get_request_data();

$name = isset($data['name']) ? trim($data['name']) : '';
$slug = isset($data['slug']) ? trim($data['slug']) : '';
if (empty($slug) && !empty($name)) {
    $slug = strtolower(preg_replace('/[^a-zA-Z0-9]+/', '-', $name));
    $slug = trim($slug, '-');
}
if (empty($name)) {
    http_response_code(400);
    echo json_encode(["error" => "Product Name is required."]);
    exit();
}

// Generate unique slug
$finalSlug = $slug;
$counter = 1;
while (true) {
    $stmt = $pdo->prepare("SELECT id FROM products WHERE slug = ?");
    $stmt->execute([$finalSlug]);
    if ($stmt->fetch()) {
        $finalSlug = $slug . '-' . $counter;
        $counter++;
    } else {
        break;
    }
}

// Resolve category ID from category name or slug
$category_name = isset($data['category']) ? trim($data['category']) : '';
$cat_stmt = $pdo->prepare("SELECT id FROM product_categories WHERE name = ? OR slug = ?");
$cat_stmt->execute([$category_name, $category_name]);
$cat = $cat_stmt->fetch();
$category_id = $cat ? $cat['id'] : 1; // Default fallback

$short_description = isset($data['short_description']) ? trim($data['short_description']) : null;
$full_description = isset($data['full_description']) ? trim($data['full_description']) : null;
$packaging_sizes = isset($data['packaging_sizes']) ? (is_array($data['packaging_sizes']) ? implode(', ', $data['packaging_sizes']) : trim($data['packaging_sizes'])) : null;
$brochure_pdf = isset($data['brochure_pdf']) ? trim($data['brochure_pdf']) : null;
$msds_pdf = isset($data['msds_pdf']) ? trim($data['msds_pdf']) : null;
$datasheet_pdf = isset($data['datasheet_pdf']) ? trim($data['datasheet_pdf']) : null;
$seo_title = isset($data['seo_title']) ? trim($data['seo_title']) : null;
$seo_description = isset($data['seo_description']) ? trim($data['seo_description']) : null;

$grade = isset($data['grade']) ? trim($data['grade']) : null;
$api_standard = isset($data['api_standard']) ? trim($data['api_standard']) : null;
$jaso_standard = isset($data['jaso_standard']) ? trim($data['jaso_standard']) : null;
$subcategory = isset($data['subcategory']) ? trim($data['subcategory']) : null;

$applications = isset($data['applications']) ? json_encode($data['applications']) : '[]';
$benefits = isset($data['benefits']) ? json_encode($data['benefits']) : '[]';
$advantages = isset($data['advantages']) ? json_encode($data['advantages']) : '[]';
$certifications = isset($data['certifications']) ? (is_array($data['certifications']) ? implode(', ', $data['certifications']) : trim($data['certifications'])) : null;
$safety_information = isset($data['safety_information']) ? trim($data['safety_information']) : null;

$status = isset($data['status']) ? trim($data['status']) : 'published';
$is_featured = isset($data['is_featured']) ? (bool)$data['is_featured'] : false;
$is_new = isset($data['is_new']) ? (bool)$data['is_new'] : false;
$display_order = isset($data['display_order']) ? (int)$data['display_order'] : 0;

$stmt = $pdo->prepare("INSERT INTO products (
    name, slug, category_id, short_description, full_description, packaging_sizes,
    brochure_pdf, msds_pdf, datasheet_pdf, seo_title, seo_description,
    grade, api_standard, jaso_standard, subcategory, applications, benefits, advantages,
    certifications, safety_information, status, is_featured, is_new, display_order
) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");

$stmt->execute([
    $name, $finalSlug, $category_id, $short_description, $full_description, $packaging_sizes,
    $brochure_pdf, $msds_pdf, $datasheet_pdf, $seo_title, $seo_description,
    $grade, $api_standard, $jaso_standard, $subcategory, $applications, $benefits, $advantages,
    $certifications, $safety_information, $status, $is_featured ? 1 : 0, $is_new ? 1 : 0, $display_order
]);

$product_id = $pdo->lastInsertId();

// Handle multiple images
if (isset($data['images']) && is_array($data['images'])) {
    foreach ($data['images'] as $img_url) {
        if (!empty($img_url)) {
            $img_stmt = $pdo->prepare("INSERT INTO product_images (product_id, image_url) VALUES (?, ?)");
            $img_stmt->execute([$product_id, $img_url]);
        }
    }
}

// Handle typical properties (technical specifications)
if (isset($data['technical_specifications']) && is_array($data['technical_specifications'])) {
    foreach ($data['technical_specifications'] as $spec) {
        $param = isset($spec['parameter']) ? trim($spec['parameter']) : (isset($spec['param_name']) ? trim($spec['param_name']) : '');
        $method = isset($spec['test_method']) ? trim($spec['test_method']) : '';
        $unit = isset($spec['unit']) ? trim($spec['unit']) : '';
        $val = isset($spec['value']) ? trim($spec['value']) : (isset($spec['param_value']) ? trim($spec['param_value']) : '');

        if (!empty($param)) {
            $spec_stmt = $pdo->prepare("INSERT INTO product_typical_properties (product_id, parameter, test_method, unit, value) VALUES (?, ?, ?, ?, ?)");
            $spec_stmt->execute([$product_id, $param, $method, $unit, $val]);
        }
    }
}

echo json_encode(["success" => true, "id" => $product_id, "slug" => $finalSlug]);
