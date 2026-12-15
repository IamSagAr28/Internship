<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: DELETE, GET');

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

$conn->set_charset("utf8");

// Get ID from query parameter
$id = isset($_GET['id']) ? intval($_GET['id']) : 0;

if ($id <= 0) {
    http_response_code(400);
    echo json_encode(['rc' => '2', 'message' => 'Invalid ID']);
    exit;
}

// Delete callback
$sql = "DELETE FROM callbacks WHERE id = $id";

if ($conn->query($sql) === TRUE) {
    if ($conn->affected_rows > 0) {
        echo json_encode(['rc' => '1', 'message' => 'Deleted successfully']);
    } else {
        http_response_code(404);
        echo json_encode(['rc' => '2', 'message' => 'Record not found']);
    }
} else {
    http_response_code(500);
    echo json_encode(['rc' => '2', 'message' => 'Error deleting: ' . $conn->error]);
}

$conn->close();
?>
