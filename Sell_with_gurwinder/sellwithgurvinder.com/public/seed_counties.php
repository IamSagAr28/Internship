<?php
// Dedicated County Seeding Script for Shared Hosting
// Visit via browser: https://sellwithgurvinder.com/seed_counties.php

require_once __DIR__.'/../vendor/autoload.php';

// Laravel bootstrap
$app = require_once __DIR__.'/../bootstrap/app.php';

// Create the application
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

try {
    echo "<h2>Starting County Pages Seeding...</h2>";
    
    require_once __DIR__ . '/../database/seed_county_pages.php';
    if (function_exists('setupAndSeedCounties')) {
        setupAndSeedCounties();
        echo "<h3 style='color: green;'>✅ All 9 Central Indiana County Pages Seeded Successfully!</h3>";
    } else {
        echo "<h3 style='color: red;'>❌ Seeding function not found.</h3>";
    }
} catch (Exception $e) {
    echo "<h3 style='color: red;'>❌ Error: " . $e->getMessage() . "</h3>";
}

echo "<br><br>";
echo "<a href='../index.php' style='font-size: 18px; font-weight: bold;'>👉 Return to Homepage</a>";
?>
