<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Referral; use Illuminate\Http\Request;

class ReferralController extends Controller
{
    public function index(Request $request)
    {
        return response()->json(Referral::with('referred')->where('referrer_id', $request->user()->id)->latest()->get());
    }

    public function stats(Request $request)
    {
        $totalReferred = Referral::where('referrer_id', $request->user()->id)->count();
        $totalCommission = Referral::where('referrer_id', $request->user()->id)->sum('commission_earned');
        return response()->json([
            'totalReferred' => $totalReferred,
            'totalCommission' => $totalCommission,
        ]);
    }
}
