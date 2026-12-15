<?php
// header_check.php - Upload to php-backend/
header('Content-Type: text/plain');

echo "--- Server Headers Investigation ---\n\n";

echo "1. trying getallheaders():\n";
if (function_exists('getallheaders')) {
    foreach (getallheaders() as $name => $value) {
        echo "$name: $value\n";
    }
} else {
    echo "getallheaders() function not found.\n";
}

echo "\n2. checking \$_SERVER array for Auth info:\n";
$keys = ['Authorization', 'HTTP_AUTHORIZATION', 'REDIRECT_HTTP_AUTHORIZATION', 'PHP_AUTH_USER', 'PHP_AUTH_PW'];
foreach ($keys as $key) {
    echo "$key: " . (isset($_SERVER[$key]) ? $_SERVER[$key] : '[NOT SET]') . "\n";
}

echo "\n3. Checking DB Connection (Re-verification):\n";
require_once 'config/database.php';
try {
    $pdo = getDBConnection();
    echo "Database: Connected OK\n";
} catch (Exception $e) {
    echo "Database: FAILED - " . $e->getMessage() . "\n";
}
?>
