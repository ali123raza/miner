<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\InvestmentPlan;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;

class InvestmentPlanController extends Controller
{
    public function index()
    {
        return response()->json(InvestmentPlan::where('is_active', true)->get());
    }

    public function show($id)
    {
        $plan = InvestmentPlan::findOrFail($id);
        return response()->json($plan);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string',
            'coin_type' => 'required|string',
            'description' => 'nullable|string',
            'min_investment' => 'required|numeric',
            'max_investment' => 'required|numeric',
            'daily_roi_percentage' => 'required|numeric',
            'duration_days' => 'required|integer',
            'hash_rate' => 'required|numeric',
            'hash_rate_unit' => 'required|string',
            'is_active' => 'boolean',
            'is_featured' => 'boolean',
        ]);
        $plan = InvestmentPlan::create($data);
        return response()->json($plan, 201);
    }

    public function update(Request $request, $id)
    {
        $plan = InvestmentPlan::findOrFail($id);
        $plan->update($request->all());
        return response()->json($plan);
    }

    public function destroy($id)
    {
        InvestmentPlan::findOrFail($id)->delete();
        return response()->json(['message' => 'Deleted']);
    }
}
