<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class VanuePhoto extends Model
{
    use HasFactory;

    protected $table = 'vanue_photos';

    protected $fillable = [
        'vanue_id',
        'image_url',
    ];

    public function venue(): BelongsTo
    {
        return $this->belongsTo(venue::class, 'vanue_id');
    }
}