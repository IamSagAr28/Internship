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

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $slug = isset($_POST['slug']) ? $conn->real_escape_string(strtolower(trim($_POST['slug']))) : '';
    
    if (empty($slug)) {
        http_response_code(400);
        echo json_encode(['rc' => '2', 'message' => 'Slug is required']);
        exit;
    }
    
    $sql = "DELETE FROM country_pages WHERE slug = '$slug'";
    
    if ($conn->query($sql) === TRUE) {
        echo json_encode(['rc' => '1', 'message' => 'Country page deleted successfully']);
    } else {
        http_response_code(500);
        echo json_encode(['rc' => '2', 'message' => 'Error deleting country page: ' . $conn->error]);
    }
} else {
    http_response_code(405);
    echo json_encode(['rc' => '2', 'message' => 'Method not allowed']);
}

$conn->close();
?>
