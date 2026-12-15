<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class blogdetails extends Model
{
    use HasFactory;
    protected $table="blogdetails";
    protected $fillable=['blogid','topicname','topicdescription','topicimage','topictag'];
}
