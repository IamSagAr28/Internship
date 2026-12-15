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
        Schema::create('blogdetails', function (Blueprint $table) {
            $table->id();
            $table->timestamps();
            $table->string('topicname');
            $table->text('topicdiscription');
            $table->string('topicimage');
            $table->string('topictag');
            $table->string('blogid');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('blogdetails');
    }
};
