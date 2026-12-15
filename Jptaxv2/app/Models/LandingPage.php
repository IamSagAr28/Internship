<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class LandingPage extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'slug',
        'status',
        'page_type',
        'parent_menu',
        'sort_order',
        'meta_title',
        'meta_description',
        'schema_script',
        'hero_data',
        'features_data',
        'services_data',
        'faqs_data',
    ];

    protected $casts = [
        'hero_data' => 'array',
        'features_data' => 'array',
        'services_data' => 'array',
        'faqs_data' => 'array',
    ];
}
