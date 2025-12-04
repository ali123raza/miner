<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Investment; use App\Models\InvestmentPlan; use App\Models\Transaction; use Illuminate\Http\Request; use Illuminate\Support\Str;

class InvestmentController extends Controller
{
    public function index(Request $request)
    {
        return response()->json(Investment::with('plan')->where('user_id', $request->user()->id)->latest()->get());
    }

    public function show(Request $request, $id)
    {
        $investment = Investment::with('plan')->where('user_id', $request->user()->id)->findOrFail($id);
        return response()->json($investment);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'investment_plan_id' => 'required|exists:investment_plans,id',
            'amount' => 'required|numeric|min:0.00000001',
        ]);
        $plan = InvestmentPlan::findOrFail($data['investment_plan_id']);

        if ($data['amount'] < $plan->min_investment || $data['amount'] > $plan->max_investment) {
            return response()->json(['message' => 'Amount must be within plan limits'], 422);
        }

        $daily = round($data['amount'] * ($plan->daily_roi_percentage / 100), 8);
        $investment = Investment::create([
            'user_id' => $request->user()->id,
            'investment_plan_id' => $plan->id,
            'amount' => $data['amount'],
            'daily_earning' => $daily,
            'status' => 'active',
            'started_at' => now(),
            'expires_at' => now()->addDays($plan->duration_days),
        ]);

        Transaction::create([
            'user_id' => $request->user()->id,
            'transaction_id' => (string) Str::uuid(),
            'type' => 'investment',
            'amount' => $data['amount'],
            'coin_type' => $plan->coin_type,
            'status' => 'completed',
            'description' => 'Subscribed to investment plan',
        ]);

        return response()->json($investment, 201);
    }

    public function dashboardStats(Request $request)
    {
        $userId = $request->user()->id;
        $totalInvested = Investment::where('user_id', $userId)->sum('amount');
        $totalEarned = Investment::where('user_id', $userId)->sum('total_earned');
        $activeCount = Investment::where('user_id', $userId)->where('status', 'active')->count();

        return response()->json([
            'totalInvested' => $totalInvested,
            'totalEarned' => $totalEarned,
            'activePlans' => $activeCount,
        ]);
    }
}
