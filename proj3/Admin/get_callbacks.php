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

$conn->set_charset("utf8");

// Fetch all callbacks
$sql = "SELECT * FROM callbacks ORDER BY created_at DESC";
$result = $conn->query($sql);

if ($result) {
    $callbacks = [];
    while ($row = $result->fetch_assoc()) {
        $callbacks[] = $row;
    }
    echo json_encode(['rc' => '1', 'data' => $callbacks]);
} else {
    http_response_code(500);
    echo json_encode(['rc' => '2', 'message' => 'Error fetching data: ' . $conn->error]);
}

$conn->close();
?>
