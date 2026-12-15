<?php
// Database Migration & Seeding Script for Shared Hosting
// Access via browser: https://sellwithgurvinder.com/migrate.php

require_once __DIR__.'/../vendor/autoload.php';

// Laravel bootstrap
$app = require_once __DIR__.'/../bootstrap/app.php';

// Create the application
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);

// Register the service providers
$kernel->bootstrap();

// Run migrations and county seeder
try {
    echo "<h2>Starting Database Setup...</h2>";
    
    $output = new Symfony\Component\Console\Output\BufferedOutput();
    $exitCode = Illuminate\Support\Facades\Artisan::call('migrate', ['--force' => true], $output);
    
    echo "<pre>" . $output->fetch() . "</pre>";
    
    if ($exitCode === 0) {
        echo "✅ Core migrations completed successfully!<br><br>";
    } else {
        echo "❌ Migration exited with code: $exitCode<br><br>";
    }

    // Run County Pages setup and seed
    if (file_exists(__DIR__ . '/../database/seed_county_pages.php')) {
        require_once __DIR__ . '/../database/seed_county_pages.php';
        echo "✅ County pages table created and seeded successfully!<br><br>";
    }
    
} catch (Exception $e) {
    echo "❌ Error: " . $e->getMessage() . "<br><br>";
}

echo "<br>";
echo "<a href='../index.php' style='font-size: 18px; font-weight: bold;'>👉 Return to Website Homepage</a>";
?>
