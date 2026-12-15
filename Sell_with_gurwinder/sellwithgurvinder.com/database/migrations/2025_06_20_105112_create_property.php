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
        Schema::create('property', function (Blueprint $table) {
            $table->id();
            $table->timestamps();
            $table->string('title')->nullable();
            $table->string('category')->nullable();
            $table->string('size')->nullable();
            $table->string('location')->nullable();
            $table->string('price')->nullable();
            $table->text('picture')->nullable();
            $table->text('discription')->nullable();
            $table->string('status')->default('Active');
            
            // Form additions
            $table->string('property_name')->nullable();
            $table->string('street_address')->nullable();
            $table->string('apartment_no')->nullable();
            $table->string('city')->nullable();
            $table->string('state')->nullable();
            $table->string('zip')->nullable();
            $table->text('description')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('property');
    }
};
