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

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $title = isset($_POST['title']) ? $conn->real_escape_string(trim($_POST['title'])) : '';
    $content = isset($_POST['content']) ? $conn->real_escape_string(trim($_POST['content'])) : '';
    $excerpt = isset($_POST['excerpt']) ? $conn->real_escape_string(trim($_POST['excerpt'])) : '';
    $category = isset($_POST['category']) ? $conn->real_escape_string($_POST['category']) : '';
    $author = isset($_POST['author']) ? $conn->real_escape_string($_POST['author']) : 'Admin';
    $image_url = isset($_POST['image_url']) ? $conn->real_escape_string($_POST['image_url']) : '';
    $tags = isset($_POST['tags']) ? $conn->real_escape_string($_POST['tags']) : '';
    $status = isset($_POST['status']) ? $conn->real_escape_string($_POST['status']) : 'published';
    
    // Generate slug from title
    $slug = strtolower(trim(preg_replace('/[^A-Za-z0-9-]+/', '-', $title)));
    
    // Validation
    if (empty($title) || empty($content) || empty($category)) {
        http_response_code(400);
        echo json_encode(['rc' => '2', 'message' => 'Title, content, and category are required']);
        exit;
    }
    
    // Insert blog
    $sql = "INSERT INTO blogs (title, slug, excerpt, content, category, author, image_url, tags, status) 
            VALUES ('$title', '$slug', '$excerpt', '$content', '$category', '$author', '$image_url', '$tags', '$status')";
    
    if ($conn->query($sql) === TRUE) {
        echo json_encode([
            'rc' => '1', 
            'message' => 'Blog created successfully',
            'blog_id' => $conn->insert_id
        ]);
    } else {
        http_response_code(500);
        echo json_encode(['rc' => '2', 'message' => 'Error creating blog: ' . $conn->error]);
    }
} else {
    http_response_code(405);
    echo json_encode(['rc' => '2', 'message' => 'Method not allowed']);
}

$conn->close();
?>
