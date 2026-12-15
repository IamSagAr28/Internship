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
        if (Schema::hasTable('county_pages') && !Schema::hasColumn('county_pages', 'redirect_from')) {
            Schema::table('county_pages', function (Blueprint $table) {
                $table->string('redirect_from')->nullable()->after('slug');
            });
        }
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        if (Schema::hasTable('county_pages') && Schema::hasColumn('county_pages', 'redirect_from')) {
            Schema::table('county_pages', function (Blueprint $table) {
                $table->dropColumn('redirect_from');
            });
        }
    }
};
