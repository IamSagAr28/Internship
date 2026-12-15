<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('landing_pages', function (Blueprint $table) {
            $table->string('page_type')->default('general')->after('status'); // general, service, location
            $table->string('parent_menu')->nullable()->after('page_type'); // individual-tax, online-payroll, locations
            $table->integer('sort_order')->default(0)->after('parent_menu');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('landing_pages', function (Blueprint $table) {
            $table->dropColumn(['page_type', 'parent_menu', 'sort_order']);
        });
    }
};
