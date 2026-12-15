<?php
require_once '../../config/cors.php';
require_once 'auth_check.php';

requireAuth();

$pdo = getDBConnection();
$stmt = $pdo->query("SELECT * FROM contacts ORDER BY created_at DESC");
$contacts = $stmt->fetchAll();

echo json_encode(['success' => true, 'data' => $contacts]);
?>
