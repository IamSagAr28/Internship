<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class property extends Model
{
    use HasFactory;
    protected $fillable = [
        'property_name', 'category', 'picture', 'description', 'status',
        'street_address', 'city', 'state', 'zip', 'apartment_no',
        'price', 'size', 'bedrooms', 'bathrooms', 'lot_size', 'year_built',
        'mls_id', 'neighborhood', 'hoa_fee', 'property_tax', 'days_on_market',
        'highlights', 'interior_features', 'exterior_features', 'schools_info',
        'virtual_tour_url'
    ];
    protected $table = 'property';

    protected static function booted()
    {
        static::saving(function ($property) {
            // Map admin form fields to public view fields
            if (isset($property->property_name)) {
                $property->title = $property->property_name;
            }
            if (isset($property->description)) {
                $property->discription = $property->description;
            }
            $locationParts = array_filter([
                $property->street_address,
                $property->city,
                $property->state,
                $property->zip
            ]);
            if (!empty($locationParts)) {
                $property->location = implode(', ', $locationParts);
            }
            if (!isset($property->price) || $property->price === '' || $property->price === null) {
                $property->price = '0';
            } else {
                // Normalize numeric price strings like "$349,900" -> "349900"
                $cleanPrice = preg_replace('/[^0-9.]/', '', (string) $property->price);
                $property->price = $cleanPrice !== '' ? $cleanPrice : '0';
            }
            if (!isset($property->size) || $property->size === '' || $property->size === null) {
                $property->size = 'N/A';
            }
        });
    }
}
