<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class InvestmentPlanSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        \App\Models\InvestmentPlan::truncate();

        \App\Models\InvestmentPlan::insert([
            [
                'name' => 'Starter BTC',
                'coin_type' => 'BTC',
                'description' => 'Beginner-friendly plan with low minimums.',
                'min_investment' => 0.0001,
                'max_investment' => 0.01,
                'daily_roi_percentage' => 0.8,
                'duration_days' => 30,
                'hash_rate' => 0.5,
                'hash_rate_unit' => 'TH/s',
                'is_active' => true,
                'is_featured' => true,
                'total_subscribers' => 0,
                'total_invested' => 0,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Pro ETH',
                'coin_type' => 'ETH',
                'description' => 'Higher ROI with moderate risk.',
                'min_investment' => 0.01,
                'max_investment' => 0.5,
                'daily_roi_percentage' => 1.2,
                'duration_days' => 60,
                'hash_rate' => 2,
                'hash_rate_unit' => 'TH/s',
                'is_active' => true,
                'is_featured' => false,
                'total_subscribers' => 0,
                'total_invested' => 0,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'USDT Stable',
                'coin_type' => 'USDT',
                'description' => 'Stable returns, perfect for conservative investors.',
                'min_investment' => 100,
                'max_investment' => 5000,
                'daily_roi_percentage' => 0.5,
                'duration_days' => 90,
                'hash_rate' => 0,
                'hash_rate_unit' => 'N/A',
                'is_active' => true,
                'is_featured' => false,
                'total_subscribers' => 0,
                'total_invested' => 0,
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}
