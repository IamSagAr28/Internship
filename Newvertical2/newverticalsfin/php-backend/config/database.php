<?php
// Database Configuration
// Update these values with your actual database credentials from Hosting Raja / cPanel

define('DB_HOST', 'localhost');
define('DB_NAME', 'newverticals_db'); 
define('DB_USER', 'newverticals123');             
define('DB_PASS', 'nvupvc@windows123');                 // Make sure this matches the password for user 'newverticals123'

function getDBConnection() {
    try {
        $dsn = "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=utf8mb4";
        $options = [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ];
        return new PDO($dsn, DB_USER, DB_PASS, $options);
    } catch (PDOException $e) {
        // In production, log this error instead of echoing
        error_log("Connection failed: " . $e->getMessage());
        header('HTTP/1.1 500 Internal Server Error');
        echo json_encode(['success' => false, 'message' => 'Database connection failed']);
        exit;
    }
}
?>
