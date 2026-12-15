<?php
// Script to seed Admin User on Shared Hosting
// This must be placed inside the "public" folder

require_once __DIR__.'/../vendor/autoload.php';

// Bootstrap Laravel
$app = require_once __DIR__.'/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

try {
    echo "Seeding Admin User into database...<br>";
    
    // Using DB Query Builder to bypass Eloquent $fillable restriction
    \Illuminate\Support\Facades\DB::table('register')->updateOrInsert(
        ['email' => 'admin@sellwithgurvinder.com'],
        [
            'name' => 'Admin',
            'contact' => '317-832-6775',
            'city' => 'Greenwood',
            'password' => 'admin123',
            'usertype' => 'admin',
            'created_at' => now(),
            'updated_at' => now(),
        ]
    );
    
    echo "✅ Admin user registered/updated successfully!<br>";
    echo "You can now log in at: <a href='/login'>Login Page</a>";
} catch (Exception $e) {
    echo "❌ Error: " . $e->getMessage() . "<br>";
}
?>
