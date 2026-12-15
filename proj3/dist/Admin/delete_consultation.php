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

$conn->set_charset("utf8");

// Get ID from POST parameter
$id = isset($_POST['id']) ? intval($_POST['id']) : 0;

if ($id <= 0) {
    http_response_code(400);
    echo json_encode(['rc' => '2', 'message' => 'Invalid ID']);
    exit;
}

// Delete consultation
$stmt = $conn->prepare("DELETE FROM free_consultations WHERE id = ?");
$stmt->bind_param("i", $id);

if ($stmt->execute()) {
    if ($stmt->affected_rows > 0) {
        echo json_encode(['rc' => '1', 'message' => 'Deleted successfully']);
    } else {
        http_response_code(404);
        echo json_encode(['rc' => '2', 'message' => 'Record not found']);
    }
} else {
    http_response_code(500);
    echo json_encode(['rc' => '2', 'message' => 'Error deleting: ' . $conn->error]);
}

$stmt->close();
$conn->close();
?>
