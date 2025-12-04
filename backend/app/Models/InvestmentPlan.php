<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class InvestmentPlan extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'coin_type',
        'description',
        'min_investment',
        'max_investment',
        'daily_roi_percentage',
        'duration_days',
        'hash_rate',
        'hash_rate_unit',
        'is_active',
        'is_featured',
        'total_subscribers',
        'total_invested',
    ];

    protected function casts(): array
    {
        return [
            'min_investment' => 'decimal:8',
            'max_investment' => 'decimal:8',
            'daily_roi_percentage' => 'decimal:2',
            'hash_rate' => 'decimal:8',
            'total_invested' => 'decimal:8',
            'is_active' => 'boolean',
            'is_featured' => 'boolean',
        ];
    }

    public function investments()
    {
        return $this->hasMany(Investment::class);
    }
}
