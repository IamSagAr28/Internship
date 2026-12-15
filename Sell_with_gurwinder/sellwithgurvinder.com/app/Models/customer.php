<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class customer extends Model
{
    use HasFactory;
    protected $table = 'customers';
    protected $fillable = [
        'name',
        'email',
        'dob',
        'type',
        'notes',
        'address',
        'city',
        'state',
        'zip_code',
        'category',
        'role',
        'home_phone',
        'business_phone',
        'cell_phone',
        'business_fax',
        'street_address',
        'county',
        'rep_first_name',
        'rep_last_name',
        'rep_middle_name',
        'rep_email',
        'rep_cell_phone',
        'iwid',
    ];
}
