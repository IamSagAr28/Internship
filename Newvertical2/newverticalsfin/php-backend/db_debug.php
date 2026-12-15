<?php
// Enable error reporting
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

header('Content-Type: text/plain');

// THESE MUST MATCH YOUR cPANEL DETAILS EXACTLY
$host = 'localhost';
$db   = 'newverticals_db'; // Check cPanel! Likely involves a prefix like 'sagar_newverticals_db'
$user = 'root';            // Check cPanel! Likely 'sagar_user' NOT 'root'
$pass = 'nvupvc@windows123';
$charset = 'utf8mb4';

$dsn = "mysql:host=$host;dbname=$db;charset=$charset";
$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
];

echo "Attempting to connect to database '$db' with user '$user'...\n";

try {
     $pdo = new PDO($dsn, $user, $pass, $options);
     echo "SUCCESS! Database connection is working.";
} catch (\PDOException $e) {
     echo "CONNECTION FAILED.\n";
     echo "Error Message: " . $e->getMessage() . "\n";
     echo "Code: " . $e->getCode();
}
?>
