<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('county_pages', function (Blueprint $table) {
            $table->id();
            $table->string('county_name');
            $table->string('badge_num', 20)->nullable(); // e.g. "01 of 09"
            $table->string('badge_text')->nullable();  // e.g. "Properties for Sale"
            $table->string('badge_emoji', 20)->nullable(); // e.g. "🌾"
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
            $table->text('strip_items')->nullable(); // JSON: [{icon, title, desc}]

            // About / Overview Section
            $table->string('about_eyebrow')->nullable();
            $table->string('about_h2')->nullable();
            $table->text('about_lead')->nullable();
            $table->text('about_desc')->nullable();
            $table->text('area_cards')->nullable(); // JSON: [{icon, title, desc}]

            // Specialist Card (Right Sidebar)
            $table->string('card_focus')->nullable();
            $table->string('card_coverage')->nullable();
            $table->string('card_cities')->nullable();
            $table->string('agent_license')->nullable();
            $table->string('agent_response')->nullable();

            // Services Grid
            $table->string('services_eyebrow')->nullable();
            $table->string('services_h2')->nullable();
            $table->text('services_lead')->nullable();
            $table->text('services_list')->nullable(); // JSON: [{icon, title, desc, link_text, link_url}]

            // Why Choose Us / Advantage Section
            $table->string('why_eyebrow')->nullable();
            $table->string('why_h2')->nullable();
            $table->text('why_lead')->nullable();
            $table->text('why_badges')->nullable(); // JSON: array of badge strings
            $table->text('why_points')->nullable(); // JSON: [{num, title, desc}]

            // FAQ & CTA
            $table->text('faqs_list')->nullable(); // JSON: [{question, answer}]
            $table->string('cta_eyebrow')->nullable();
            $table->string('cta_h2')->nullable();
            $table->text('cta_desc')->nullable();

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('county_pages');
    }
};
