<?php
require_once '../config/cors.php';
require_once '../config/database.php';

$method = $_SERVER['REQUEST_METHOD'];
$pdo = getDBConnection();

// GET - Public - List blogs
if ($method === 'GET') {
    try {
        $stmt = $pdo->query("SELECT * FROM blogs ORDER BY created_at DESC");
        echo json_encode(['success' => true, 'data' => $stmt->fetchAll()]);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'DB Error: ' . $e->getMessage()]);
    }
    exit;
}

// For modifying data, we need auth
// We can't easily include auth_check.php because path is different, 
// so we inline the check or adjust path.
// Adjusting path to include auth logic:
require_once __DIR__ . '/admin/auth_check.php';
// Wait, require_once path is relative to the script location.
// Script is c:\...\api\blogs.php.
// Auth check is c:\...\api\admin\auth_check.php.
// So 'admin/auth_check.php' is correct.
// BUT auth_check.php has require_once '../../config/database.php'.
// If included from api/blogs.php, '../../' takes us comfortably to php-backend/config/...?
// api/admin/auth_check.php -> ../../config is api/config (WRONG).
// api/admin/ is depth 2. ../../ is root of php-backend.
// If running from api/blogs.php (depth 1), then admin/auth_check.php runs.
// Inside auth_check.php, __DIR__ is api/admin. So relative requires inside it are relative to IT.
// So it should work.

requireAuth();

$input = json_decode(file_get_contents('php://input'), true);

if ($method === 'POST') {
    $title = $input['title'] ?? '';
    $excerpt = $input['excerpt'] ?? '';
    $content = $input['content'] ?? '';
    $image_url = $input['image_url'] ?? '';

    try {
        $stmt = $pdo->prepare("INSERT INTO blogs (title, excerpt, content, image_url) VALUES (?, ?, ?, ?)");
        $stmt->execute([$title, $excerpt, $content, $image_url]);
        echo json_encode(['success' => true, 'message' => 'Blog created']);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'DB Error: ' . $e->getMessage()]);
    }
}
elseif ($method === 'PUT') {
    $id = $input['id'] ?? null;
    $title = $input['title'] ?? '';
    $excerpt = $input['excerpt'] ?? '';
    $content = $input['content'] ?? '';
    $image_url = $input['image_url'] ?? '';

    if (!$id) {
        http_response_code(400); 
        echo json_encode(['success'=>false, 'message'=>'ID required']); 
        exit;
    }

    try {
        $stmt = $pdo->prepare("UPDATE blogs SET title=?, excerpt=?, content=?, image_url=? WHERE id=?");
        $stmt->execute([$title, $excerpt, $content, $image_url, $id]);
        echo json_encode(['success' => true, 'message' => 'Blog updated']);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'DB Error: ' . $e->getMessage()]);
    }
}
elseif ($method === 'DELETE') {
    $id = $_GET['id'] ?? null;
    if (!$id) {
         http_response_code(400); 
         echo json_encode(['success'=>false, 'message'=>'ID required']); 
         exit;
    }
    
    try {
        $stmt = $pdo->prepare("DELETE FROM blogs WHERE id=?");
        $stmt->execute([$id]);
        echo json_encode(['success' => true, 'message' => 'Blog deleted']);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'DB Error: ' . $e->getMessage()]);
    }
}
?>
