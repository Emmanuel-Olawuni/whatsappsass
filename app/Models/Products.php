<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Products extends Model
{

    protected $fillable = [
        'name',
        'price',
        'compare_at_price',
        'description',
        'stock_quantity',
        'image',
        'is_active',
    ];
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
