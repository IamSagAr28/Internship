<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Document extends Model
{
    protected $fillable = ['user_id', 'name', 'path', 'size', 'type', 'is_client_uploaded'];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
