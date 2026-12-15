<?php
require_once 'config/database.php';

echo "<h1>Resetting Admin User</h1>";

try {
    $pdo = getDBConnection();
    
    // 1. Delete existing admin to avoid conflicts
    $stmt = $pdo->prepare("DELETE FROM admin_users WHERE username = 'admin'");
    $stmt->execute();
    echo "Old admin user removed (if existed).<br>";
    
    // 2. Create new hash for 'admin123'
    $password = 'admin123';
    $hash = password_hash($password, PASSWORD_DEFAULT);
    
    // 3. Insert new admin
    $stmt = $pdo->prepare("INSERT INTO admin_users (username, password_hash) VALUES ('admin', ?)");
    $stmt->execute([$hash]);
    
    echo "<h2>SUCCESS: Admin user created!</h2>";
    echo "<p><strong>Username:</strong> admin</p>";
    echo "<p><strong>Password:</strong> admin123</p>";
    echo "<p><a href='../admin/login'>Go to Login</a></p>";
    
    // Verify the hash immediately to be sure
    echo "<h3>Verification Check:</h3>";
    $check = $pdo->query("SELECT password_hash FROM admin_users WHERE username = 'admin'")->fetch();
    if (password_verify('admin123', $check['password_hash'])) {
        echo "<span style='color:green'>SHA Hash Verification PASSED. You can login.</span>";
    } else {
        echo "<span style='color:red'>SHA Hash Verification FAILED. PHP versions might be mismatched.</span>";
    }

} catch (PDOException $e) {
    echo "<h2 style='color:red'>Error: " . $e->getMessage() . "</h2>";
}
?>
