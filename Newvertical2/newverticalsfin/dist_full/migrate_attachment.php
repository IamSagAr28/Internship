<?php
require_once 'config/database.php';

try {
    $pdo = getDBConnection();
    
    // Check if column exists
    $stmt = $pdo->prepare("SHOW COLUMNS FROM contacts LIKE 'attachment_path'");
    $stmt->execute();
    $result = $stmt->fetch();
    
    if (!$result) {
        // Add the column
        $sql = "ALTER TABLE contacts ADD COLUMN attachment_path VARCHAR(255) DEFAULT NULL AFTER message";
        $pdo->exec($sql);
        echo "Successfully added 'attachment_path' column to contacts table.\n";
    } else {
        echo "Column 'attachment_path' already exists.\n";
    }
    
    // Create uploads directory if it doesn't exist
    $uploadDir = __DIR__ . '/uploads';
    if (!is_dir($uploadDir)) {
        mkdir($uploadDir, 0755, true);
        // Create index.php to prevent directory listing
        file_put_contents($uploadDir . '/index.php', '<?php // Silence is golden');
        echo "Created uploads directory.\n";
    } else {
        echo "Uploads directory already exists.\n";
    }

} catch (PDOException $e) {
    die("DB Error: " . $e->getMessage() . "\n");
} catch (Exception $e) {
    die("Error: " . $e->getMessage() . "\n");
}
?>
