<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class FieldPrice extends Model
{
    use HasFactory;

    protected $fillable = [
        'field_id',
        'day_of_week',
        'start_time',
        'end_time',
        'price',
    ];

    protected function casts(): array
    {
        return [
            'day_of_week' => 'integer',
            'price' => 'decimal:2',
        ];
    }

    public function field(): BelongsTo
    {
        return $this->belongsTo(Field::class);
    }
}