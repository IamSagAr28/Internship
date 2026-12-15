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
        Schema::table('property', function (Blueprint $table) {
            if (!Schema::hasColumn('property', 'bedrooms')) {
                $table->string('bedrooms', 50)->nullable()->after('size');
            }
            if (!Schema::hasColumn('property', 'bathrooms')) {
                $table->string('bathrooms', 50)->nullable()->after('bedrooms');
            }
            if (!Schema::hasColumn('property', 'lot_size')) {
                $table->string('lot_size', 100)->nullable()->after('bathrooms');
            }
            if (!Schema::hasColumn('property', 'year_built')) {
                $table->string('year_built', 20)->nullable()->after('lot_size');
            }
            if (!Schema::hasColumn('property', 'mls_id')) {
                $table->string('mls_id', 100)->nullable()->after('year_built');
            }
            if (!Schema::hasColumn('property', 'neighborhood')) {
                $table->string('neighborhood', 150)->nullable()->after('mls_id');
            }
            if (!Schema::hasColumn('property', 'hoa_fee')) {
                $table->string('hoa_fee', 50)->nullable()->after('price');
            }
            if (!Schema::hasColumn('property', 'property_tax')) {
                $table->string('property_tax', 50)->nullable()->after('hoa_fee');
            }
            if (!Schema::hasColumn('property', 'days_on_market')) {
                $table->string('days_on_market', 50)->nullable()->after('status');
            }
            if (!Schema::hasColumn('property', 'highlights')) {
                $table->text('highlights')->nullable()->after('description');
            }
            if (!Schema::hasColumn('property', 'interior_features')) {
                $table->text('interior_features')->nullable()->after('highlights');
            }
            if (!Schema::hasColumn('property', 'exterior_features')) {
                $table->text('exterior_features')->nullable()->after('interior_features');
            }
            if (!Schema::hasColumn('property', 'schools_info')) {
                $table->text('schools_info')->nullable()->after('exterior_features');
            }
            if (!Schema::hasColumn('property', 'virtual_tour_url')) {
                $table->string('virtual_tour_url', 500)->nullable()->after('schools_info');
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('property', function (Blueprint $table) {
            $cols = [
                'bedrooms', 'bathrooms', 'lot_size', 'year_built', 'mls_id',
                'neighborhood', 'hoa_fee', 'property_tax', 'days_on_market',
                'highlights', 'interior_features', 'exterior_features',
                'schools_info', 'virtual_tour_url'
            ];
            foreach ($cols as $col) {
                if (Schema::hasColumn('property', $col)) {
                    $table->dropColumn($col);
                }
            }
        });
    }
};
