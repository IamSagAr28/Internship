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

// Check if blogs table exists, if not create it
$tableCheck = $conn->query("SHOW TABLES LIKE 'blogs'");
if ($tableCheck->num_rows == 0) {
    // Create blogs table
    $createTable = "CREATE TABLE IF NOT EXISTS blogs (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        slug VARCHAR(255) NOT NULL UNIQUE,
        excerpt TEXT,
        content TEXT NOT NULL,
        category VARCHAR(100) NOT NULL,
        author VARCHAR(100) DEFAULT 'Admin',
        image_url VARCHAR(500),
        tags VARCHAR(255),
        status ENUM('draft', 'published') DEFAULT 'published',
        views INT DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_category (category),
        INDEX idx_status (status),
        INDEX idx_created_at (created_at)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci";
    
    if (!$conn->query($createTable)) {
        http_response_code(500);
        die(json_encode(['rc' => '2', 'message' => 'Error creating blogs table: ' . $conn->error]));
    }
}

// Get query parameters
$category = isset($_GET['category']) ? $conn->real_escape_string($_GET['category']) : '';
$status = isset($_GET['status']) ? $conn->real_escape_string($_GET['status']) : 'published';

// Build SQL query
$sql = "SELECT * FROM blogs WHERE 1=1";
if (!empty($category) && $category !== 'All') {
    $sql .= " AND category = '$category'";
}
if (!empty($status)) {
    $sql .= " AND status = '$status'";
}
$sql .= " ORDER BY created_at DESC";

$result = $conn->query($sql);

if ($result) {
    $blogs = [];
    while ($row = $result->fetch_assoc()) {
        $blogs[] = $row;
    }
    echo json_encode(['rc' => '1', 'data' => $blogs]);
} else {
    http_response_code(500);
    echo json_encode(['rc' => '2', 'message' => 'Error fetching blogs: ' . $conn->error]);
}

$conn->close();
?>
