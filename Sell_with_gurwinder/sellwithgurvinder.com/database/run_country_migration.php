<?php

require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';

$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\Schema;
use Illuminate\Database\Schema\Blueprint;

function createTable() {
    if (!Schema::hasTable('country_pages')) {
        Schema::create('country_pages', function (Blueprint $table) {
            $table->id();
            $table->string('country_name');
            $table->string('country_code', 10)->nullable();
            $table->string('flag_emoji', 20)->nullable();
            $table->string('slug')->unique();
            
            // SEO & General
            $table->string('title')->nullable();
            $table->string('meta_title')->nullable();
            $table->text('meta_description')->nullable();
            $table->text('meta_keywords')->nullable();
            $table->boolean('status')->default(true);

            // Hero Section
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

            // Highlight Strip (4 items)
            $table->text('strip_items')->nullable();

            // About / Overview Section
            $table->string('about_eyebrow')->nullable();
            $table->string('about_h2')->nullable();
            $table->text('about_lead')->nullable();
            $table->text('about_desc')->nullable();
            $table->text('area_cards')->nullable();

            // Specialist Card (Right Sidebar)
            $table->string('agent_focus')->nullable();
            $table->string('agent_coverage')->nullable();
            $table->string('agent_cities')->nullable();
            $table->string('agent_license')->nullable();
            $table->string('agent_response')->nullable();

            // Services Grid
            $table->string('services_eyebrow')->nullable();
            $table->string('services_h2')->nullable();
            $table->text('services_lead')->nullable();
            $table->text('services_list')->nullable();

            // Why Choose Us / Advantage Section
            $table->string('why_eyebrow')->nullable();
            $table->string('why_h2')->nullable();
            $table->text('why_lead')->nullable();
            $table->text('why_badges')->nullable();
            $table->text('why_points')->nullable();

            // FAQ & CTA
            $table->text('faqs_list')->nullable();
            $table->string('cta_eyebrow')->nullable();
            $table->string('cta_h2')->nullable();
            $table->text('cta_desc')->nullable();

            $table->timestamps();
        });
        echo "Table 'country_pages' created successfully.\n";
    } else {
        echo "Table 'country_pages' already exists.\n";
    }
}

try {
    createTable();
} catch (\Exception $e) {
    echo "Primary DB connection error: " . $e->getMessage() . "\n";
    echo "Attempting with SQLite fallback...\n";
    
    // Switch to sqlite
    config(['database.default' => 'sqlite']);
    config(['database.connections.sqlite.database' => database_path('database.sqlite')]);
    if (!file_exists(database_path('database.sqlite'))) {
        touch(database_path('database.sqlite'));
    }
    createTable();
}
