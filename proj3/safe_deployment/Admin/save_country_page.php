<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

// Database configuration
$servername = "localhost";
$username = "limatso1_limatsoftsolutionscom2";
$password = "Limat#8726420202";
$dbname = "limatso1_consultant";

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    http_response_code(500);
    die(json_encode(['rc' => '2', 'message' => 'Database connection failed: ' . $conn->connect_error]));
}

$conn->set_charset("utf8mb4");

// Check if country_pages table exists, if not create it
$createTable = "CREATE TABLE IF NOT EXISTS country_pages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    slug VARCHAR(100) NOT NULL UNIQUE,
    country_name VARCHAR(150) NOT NULL,
    page_data LONGTEXT NOT NULL,
    is_active TINYINT(1) DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_slug (slug)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci";
$conn->query($createTable);

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $slug = isset($_POST['slug']) ? $conn->real_escape_string(strtolower(trim($_POST['slug']))) : '';
    $country_name = isset($_POST['country_name']) ? $conn->real_escape_string(trim($_POST['country_name'])) : '';
    $page_data = isset($_POST['page_data']) ? $conn->real_escape_string(trim($_POST['page_data'])) : '';
    $is_active = isset($_POST['is_active']) ? intval($_POST['is_active']) : 1;

    if (empty($slug) || empty($country_name) || empty($page_data)) {
        http_response_code(400);
        echo json_encode(['rc' => '2', 'message' => 'Slug, country name, and page data are required']);
        exit;
    }

    // Upsert query
    $sql = "INSERT INTO country_pages (slug, country_name, page_data, is_active) 
            VALUES ('$slug', '$country_name', '$page_data', $is_active)
            ON DUPLICATE KEY UPDATE 
            country_name = VALUES(country_name),
            page_data = VALUES(page_data),
            is_active = VALUES(is_active),
            updated_at = CURRENT_TIMESTAMP";

    if ($conn->query($sql) === TRUE) {
        echo json_encode([
            'rc' => '1',
            'message' => 'Country page saved successfully',
            'slug' => $slug
        ]);
    } else {
        http_response_code(500);
        echo json_encode(['rc' => '2', 'message' => 'Error saving country page: ' . $conn->error]);
    }
} else {
    http_response_code(405);
    echo json_encode(['rc' => '2', 'message' => 'Method not allowed']);
}

$conn->close();
?>
