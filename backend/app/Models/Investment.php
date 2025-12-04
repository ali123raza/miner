<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Investment extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'investment_plan_id',
        'amount',
        'total_earned',
        'daily_earning',
        'status',
        'started_at',
        'expires_at',
        'last_earning_at',
    ];

    protected function casts(): array
    {
        return [
            'amount' => 'decimal:8',
            'total_earned' => 'decimal:8',
            'daily_earning' => 'decimal:8',
            'started_at' => 'datetime',
            'expires_at' => 'datetime',
            'last_earning_at' => 'datetime',
        ];
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function plan()
    {
        return $this->belongsTo(InvestmentPlan::class, 'investment_plan_id');
    }
}
