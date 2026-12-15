<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CountyPage extends Model
{
    use HasFactory;

    protected $table = 'county_pages';

    protected $fillable = [
        'county_name',
        'badge_num',
        'badge_text',
        'badge_emoji',
        'slug',
        'redirect_from',
        'title',
        'meta_title',
        'meta_description',
        'meta_keywords',
        'status',
        'hero_tag',
        'hero_title',
        'hero_desc',
        'hero_bg_image',
        'stat1_num',
        'stat1_lbl',
        'stat2_num',
        'stat2_lbl',
        'stat3_num',
        'stat3_lbl',
        'stat4_num',
        'stat4_lbl',
        'strip_items',
        'about_eyebrow',
        'about_h2',
        'about_lead',
        'about_desc',
        'area_cards',
        'card_focus',
        'card_coverage',
        'card_cities',
        'agent_license',
        'agent_response',
        'services_eyebrow',
        'services_h2',
        'services_lead',
        'services_list',
        'why_eyebrow',
        'why_h2',
        'why_lead',
        'why_badges',
        'why_points',
        'faqs_list',
        'cta_eyebrow',
        'cta_h2',
        'cta_desc',
    ];

    protected $casts = [
        'status' => 'boolean',
        'strip_items' => 'array',
        'area_cards' => 'array',
        'services_list' => 'array',
        'why_badges' => 'array',
        'why_points' => 'array',
        'faqs_list' => 'array',
    ];

    public function scopeActive($query)
    {
        return $query->where('status', true);
    }
}
