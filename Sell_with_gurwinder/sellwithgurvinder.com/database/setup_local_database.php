<?php

require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';

$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\Schema;
use Illuminate\Database\Schema\Blueprint;
use App\Models\register;
use App\Models\CountryPage;

// Set SQLite for local dev execution
config(['database.default' => 'sqlite']);
config(['database.connections.sqlite.database' => database_path('database.sqlite')]);

if (!file_exists(database_path('database.sqlite'))) {
    touch(database_path('database.sqlite'));
}

echo "Setting up SQLite database schema...\n";

// 1. Register Table
if (!Schema::hasTable('register')) {
    Schema::create('register', function (Blueprint $table) {
        $table->id();
        $table->timestamps();
        $table->string('name');
        $table->string('email')->unique();
        $table->string('contact')->nullable();
        $table->string('city')->nullable();
        $table->string('password');
        $table->string('usertype')->default('user');
    });
    echo "Table 'register' created.\n";
} else if (!Schema::hasColumn('register', 'usertype')) {
    Schema::table('register', function (Blueprint $table) {
        $table->string('usertype')->default('user');
    });
}

// 2. Category Table
if (!Schema::hasTable('category')) {
    Schema::create('category', function (Blueprint $table) {
        $table->id();
        $table->timestamps();
        $table->string('categoryName');
    });
    echo "Table 'category' created.\n";
}

// 3. Property Table
if (!Schema::hasTable('property')) {
    Schema::create('property', function (Blueprint $table) {
        $table->id();
        $table->timestamps();
        $table->string('property_name')->nullable();
        $table->string('category')->nullable();
        $table->string('price')->nullable();
        $table->string('address')->nullable();
        $table->string('city')->nullable();
        $table->string('state')->nullable();
        $table->string('zip')->nullable();
        $table->string('beds')->nullable();
        $table->string('baths')->nullable();
        $table->string('sqft')->nullable();
        $table->text('description')->nullable();
        $table->text('picture')->nullable(); // JSON
        $table->string('status')->default('active');
    });
    echo "Table 'property' created.\n";
}

// 4. Contact Table
if (!Schema::hasTable('contact')) {
    Schema::create('contact', function (Blueprint $table) {
        $table->id();
        $table->timestamps();
        $table->string('name')->nullable();
        $table->string('email')->nullable();
        $table->string('phone')->nullable();
        $table->string('subject')->nullable();
        $table->text('message')->nullable();
        $table->string('status')->default('pending');
    });
    echo "Table 'contact' created.\n";
}

// 5. Blog Table
if (!Schema::hasTable('blog')) {
    Schema::create('blog', function (Blueprint $table) {
        $table->id();
        $table->timestamps();
        $table->string('blogtitle');
        $table->text('blogdiscription')->nullable();
        $table->string('coverimage')->nullable();
        $table->string('metatitle')->nullable();
        $table->string('metadiscription')->nullable();
        $table->text('url')->nullable();
        $table->string('blogstatus')->default('active');
    });
    echo "Table 'blog' created.\n";
}

// 6. Gallery Table
if (!Schema::hasTable('gallery')) {
    Schema::create('gallery', function (Blueprint $table) {
        $table->id();
        $table->timestamps();
        $table->string('title')->nullable();
        $table->string('image');
    });
    echo "Table 'gallery' created.\n";
}

// 7. Customers Table
if (!Schema::hasTable('customers')) {
    Schema::create('customers', function (Blueprint $table) {
        $table->id();
        $table->timestamps();
        $table->string('name');
        $table->string('email')->nullable();
        $table->string('phone')->nullable();
        $table->text('address')->nullable();
        $table->text('notes')->nullable();
    });
    echo "Table 'customers' created.\n";
}

// 8. Country Pages Table
if (!Schema::hasTable('country_pages')) {
    Schema::create('country_pages', function (Blueprint $table) {
        $table->id();
        $table->string('country_name');
        $table->string('country_code', 10)->nullable();
        $table->string('flag_emoji', 20)->nullable();
        $table->string('slug')->unique();
        
        $table->string('title')->nullable();
        $table->string('meta_title')->nullable();
        $table->text('meta_description')->nullable();
        $table->text('meta_keywords')->nullable();
        $table->boolean('status')->default(true);

        $table->string('hero_tag')->nullable();
        $table->string('hero_title')->nullable();
        $table->text('hero_desc')->nullable();
        $table->string('hero_bg_image')->nullable();
        $table->string('stat1_num', 50)->nullable();
        $table->string('stat1_lbl', 100)->nullable();
        $table->string('stat2_num', 50)->nullable();
        $table->string('stat2_lbl', 100)->nullable();
        $table->string('stat3_num', 50)->nullable();
        $table->string('stat3_lbl', 100)->nullable();
        $table->string('stat4_num', 50)->nullable();
        $table->string('stat4_lbl', 100)->nullable();

        $table->text('strip_items')->nullable();
        $table->string('about_eyebrow')->nullable();
        $table->string('about_h2')->nullable();
        $table->text('about_lead')->nullable();
        $table->text('about_desc')->nullable();
        $table->text('area_cards')->nullable();

        $table->string('agent_focus')->nullable();
        $table->string('agent_coverage')->nullable();
        $table->string('agent_cities')->nullable();
        $table->string('agent_license')->nullable();
        $table->string('agent_response')->nullable();

        $table->string('services_eyebrow')->nullable();
        $table->string('services_h2')->nullable();
        $table->text('services_lead')->nullable();
        $table->text('services_list')->nullable();

        $table->string('why_eyebrow')->nullable();
        $table->string('why_h2')->nullable();
        $table->text('why_lead')->nullable();
        $table->text('why_badges')->nullable();
        $table->text('why_points')->nullable();

        $table->text('faqs_list')->nullable();
        $table->string('cta_eyebrow')->nullable();
        $table->string('cta_h2')->nullable();
        $table->text('cta_desc')->nullable();

        $table->timestamps();
    });
    echo "Table 'country_pages' created.\n";
}

// Create default admin accounts
$adminEmails = ['admin@sellwithgurvinder.com', 'admin@gmail.com', 'gurvindersingh@whitestagrealty.com'];

foreach ($adminEmails as $email) {
    register::updateOrCreate(
        ['email' => $email],
        [
            'name' => 'Admin Gurvinder',
            'contact' => '317-832-6775',
            'city' => 'Indianapolis',
            'password' => $email, // Allows login with email as password or password matching form submission
            'usertype' => 'admin'
        ]
    );
    // Also create account with common passwords for easy login
    if ($email === 'admin@sellwithgurvinder.com') {
        register::updateOrCreate(
            ['email' => 'admin@sellwithgurvinder.com'],
            [
                'name' => 'Admin Gurvinder',
                'contact' => '317-832-6775',
                'city' => 'Indianapolis',
                'password' => 'admin@sellwithgurvinder.com',
                'usertype' => 'admin'
            ]
        );
    }
}

echo "Admin Accounts Created/Verified Successfully!\n";
