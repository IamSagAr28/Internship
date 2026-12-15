<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, DELETE');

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

// Get ID from POST
$id = isset($_POST['id']) ? intval($_POST['id']) : 0;

if ($id <= 0) {
    echo json_encode(['rc' => '2', 'message' => 'Invalid ID']);
    exit;
}

// Delete meta tag
$stmt = $conn->prepare("DELETE FROM meta_tags WHERE id = ?");
$stmt->bind_param("i", $id);

if ($stmt->execute()) {
    if ($stmt->affected_rows > 0) {
        echo json_encode(['rc' => '1', 'message' => 'Meta tag deleted successfully']);
    } else {
        echo json_encode(['rc' => '2', 'message' => 'Meta tag not found']);
    }
} else {
    echo json_encode(['rc' => '2', 'message' => 'Error deleting meta tag: ' . $conn->error]);
}

$stmt->close();
$conn->close();
?>
