<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('investment_plans', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('coin_type'); // BTC, ETH, USDT, etc
            $table->text('description');
            $table->decimal('min_investment', 20, 8);
            $table->decimal('max_investment', 20, 8);
            $table->decimal('daily_roi_percentage', 5, 2);
            $table->integer('duration_days');
            $table->decimal('hash_rate', 20, 8);
            $table->string('hash_rate_unit'); // TH/s, GH/s, etc
            $table->boolean('is_active')->default(true);
            $table->boolean('is_featured')->default(false);
            $table->integer('total_subscribers')->default(0);
            $table->decimal('total_invested', 20, 8)->default(0);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('investment_plans');
    }
};
