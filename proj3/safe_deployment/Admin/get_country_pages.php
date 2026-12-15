<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET');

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
$tableCheck = $conn->query("SHOW TABLES LIKE 'country_pages'");
if ($tableCheck->num_rows == 0) {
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
    
    if (!$conn->query($createTable)) {
        http_response_code(500);
        die(json_encode(['rc' => '2', 'message' => 'Error creating country_pages table: ' . $conn->error]));
    }
}

// Fetch all country pages
$sql = "SELECT id, slug, country_name, page_data, is_active, created_at, updated_at FROM country_pages ORDER BY country_name ASC";
$result = $conn->query($sql);

if ($result) {
    $pages = [];
    while ($row = $result->fetch_assoc()) {
        $pages[] = $row;
    }
    echo json_encode(['rc' => '1', 'data' => $pages]);
} else {
    http_response_code(500);
    echo json_encode(['rc' => '2', 'message' => 'Error fetching country pages: ' . $conn->error]);
}

$conn->close();
?>
