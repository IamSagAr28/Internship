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
        Schema::create('blog', function (Blueprint $table) {
            $table->id();
            $table->timestamps();
            $table->string('blogtitle');
            $table->text('blogdiscription')->nullable();
            $table->string('coverimage');
            $table->string('metatitle');
            $table->string('metadiscription');
            $table->text('url')->nullable();
            $table->string('blogstatus');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('blog');
    }
};
