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
    die(json_encode(['rc' => '2', 'message' => 'Database connection failed']));
}

$conn->set_charset("utf8mb4");

// Check if meta_tags table exists, if not create it
$tableCheck = $conn->query("SHOW TABLES LIKE 'meta_tags'");
if ($tableCheck->num_rows == 0) {
    // Create meta_tags table
    $createTable = "CREATE TABLE IF NOT EXISTS meta_tags (
        id INT AUTO_INCREMENT PRIMARY KEY,
        page_id VARCHAR(100) NOT NULL UNIQUE,
        page_title VARCHAR(255) NOT NULL,
        meta_keywords TEXT,
        meta_description TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_page_id (page_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci";
    
    if (!$conn->query($createTable)) {
        http_response_code(500);
        die(json_encode(['rc' => '2', 'message' => 'Error creating meta_tags table: ' . $conn->error]));
    }
}

// Fetch all meta tags
$sql = "SELECT * FROM meta_tags ORDER BY created_at DESC";
$result = $conn->query($sql);

if ($result) {
    $metaTags = [];
    while ($row = $result->fetch_assoc()) {
        $metaTags[] = $row;
    }
    echo json_encode(['rc' => '1', 'data' => $metaTags]);
} else {
    http_response_code(500);
    echo json_encode(['rc' => '2', 'message' => 'Error fetching meta tags: ' . $conn->error]);
}

$conn->close();
?>
