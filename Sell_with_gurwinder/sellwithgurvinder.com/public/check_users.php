<?php
// Temporary script to inspect the registered users table
require_once __DIR__.'/../vendor/autoload.php';
$app = require_once __DIR__.'/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

try {
    $users = \Illuminate\Support\Facades\DB::table('register')->get();
    echo "<h3>Total Registered Users: " . count($users) . "</h3>";
    echo "<table border='1' cellpadding='10'>";
    echo "<tr><th>ID</th><th>Name</th><th>Email</th><th>Password (Plaintext)</th><th>User Type</th></tr>";
    foreach ($users as $user) {
        echo "<tr>";
        echo "<td>" . ($user->id ?? 'N/A') . "</td>";
        echo "<td>" . ($user->name ?? 'N/A') . "</td>";
        echo "<td>" . ($user->email ?? 'N/A') . "</td>";
        echo "<td>" . ($user->password ?? 'N/A') . "</td>";
        echo "<td>" . ($user->usertype ?? 'N/A') . "</td>";
        echo "</tr>";
    }
    echo "</table>";
} catch (Exception $e) {
    echo "❌ Error: " . $e->getMessage();
}
?>
