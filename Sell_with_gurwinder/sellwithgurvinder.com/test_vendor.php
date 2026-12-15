<?php
echo "Testing vendor folder location...<br>";

// Test 1: Check if vendor exists in current directory
if (file_exists(__DIR__.'/vendor/autoload.php')) {
    echo "✅ vendor/autoload.php found in current directory<br>";
    require __DIR__.'/vendor/autoload.php';
    echo "✅ Successfully loaded autoloader<br>";
} else {
    echo "❌ vendor/autoload.php NOT found in current directory<br>";
}

// Test 2: Check if vendor exists in parent directory  
if (file_exists(__DIR__.'/../vendor/autoload.php')) {
    echo "✅ vendor/autoload.php found in parent directory<br>";
} else {
    echo "❌ vendor/autoload.php NOT found in parent directory<br>";
}

echo "<br>Current directory: " . __DIR__;
echo "<br>Document root: " . $_SERVER['DOCUMENT_ROOT'];
?>
