<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');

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

// Get POST data
$page_id = isset($_POST['page_id']) ? trim($_POST['page_id']) : '';
$page_title = isset($_POST['page_title']) ? trim($_POST['page_title']) : '';
$meta_keywords = isset($_POST['meta_keywords']) ? trim($_POST['meta_keywords']) : '';
$meta_description = isset($_POST['meta_description']) ? trim($_POST['meta_description']) : '';
$id = isset($_POST['id']) ? intval($_POST['id']) : 0;

// Validation
if (empty($page_id) || empty($page_title)) {
    echo json_encode(['rc' => '2', 'message' => 'Page ID and Page Title are required']);
    exit;
}

if ($id > 0) {
    // Update existing meta tag
    $stmt = $conn->prepare("UPDATE meta_tags SET page_id = ?, page_title = ?, meta_keywords = ?, meta_description = ? WHERE id = ?");
    $stmt->bind_param("ssssi", $page_id, $page_title, $meta_keywords, $meta_description, $id);
    
    if ($stmt->execute()) {
        echo json_encode(['rc' => '1', 'message' => 'Meta tag updated successfully']);
    } else {
        echo json_encode(['rc' => '2', 'message' => 'Error updating meta tag: ' . $conn->error]);
    }
    $stmt->close();
} else {
    // Insert new meta tag
    $stmt = $conn->prepare("INSERT INTO meta_tags (page_id, page_title, meta_keywords, meta_description) VALUES (?, ?, ?, ?)");
    $stmt->bind_param("ssss", $page_id, $page_title, $meta_keywords, $meta_description);
    
    if ($stmt->execute()) {
        echo json_encode(['rc' => '1', 'message' => 'Meta tag added successfully']);
    } else {
        if ($conn->errno === 1062) {
            echo json_encode(['rc' => '2', 'message' => 'Page ID already exists']);
        } else {
            echo json_encode(['rc' => '2', 'message' => 'Error adding meta tag: ' . $conn->error]);
        }
    }
    $stmt->close();
}

$conn->close();
?>
