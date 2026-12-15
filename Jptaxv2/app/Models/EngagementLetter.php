<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class EngagementLetter extends Model
{
    protected $fillable = ['user_id', 'name', 'email', 'signature_type', 'signature_data', 'pdf_path'];
}
