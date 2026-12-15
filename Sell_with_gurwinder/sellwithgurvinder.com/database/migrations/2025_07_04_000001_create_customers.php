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
        Schema::create('customers', function (Blueprint $table) {
            $table->id();
            $table->timestamps();
            $table->string('name')->nullable();
            $table->string('email')->nullable();
            $table->string('dob')->nullable();
            $table->string('type')->nullable();
            $table->text('notes')->nullable();
            $table->string('address')->nullable();
            $table->string('city')->nullable();
            $table->string('state')->nullable();
            $table->string('zip_code')->nullable();
            $table->string('category')->nullable();
            $table->string('role')->nullable();
            $table->string('home_phone')->nullable();
            $table->string('business_phone')->nullable();
            $table->string('cell_phone')->nullable();
            $table->string('business_fax')->nullable();
            $table->string('street_address')->nullable();
            $table->string('county')->nullable();
            $table->string('rep_first_name')->nullable();
            $table->string('rep_last_name')->nullable();
            $table->string('rep_middle_name')->nullable();
            $table->string('rep_email')->nullable();
            $table->string('rep_cell_phone')->nullable();
            $table->string('iwid')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('customers');
    }
};
