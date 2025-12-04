<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Withdrawal; use App\Models\Wallet; use App\Models\Transaction; use Illuminate\Http\Request;

class WithdrawalController extends Controller
{
    public function index(Request $request)
    {
        return response()->json(Withdrawal::where('user_id', $request->user()->id)->latest()->get());
    }

    public function show(Request $request, $id)
    {
        $withdrawal = Withdrawal::where('user_id', $request->user()->id)->findOrFail($id);
        return response()->json($withdrawal);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'coin_type' => 'required|string',
            'amount' => 'required|numeric|min:0.00000001',
            'wallet_address' => 'required|string',
        ]);

        $wallet = Wallet::where('user_id', $request->user()->id)->where('coin_type', $data['coin_type'])->first();
        if (!$wallet || $wallet->balance < $data['amount']) {
            return response()->json(['message' => 'Insufficient balance'], 422);
        }

        $fee = round($data['amount'] * 0.01, 8);
        $net = round($data['amount'] - $fee, 8);

        $wallet->update([
            'balance' => $wallet->balance - $data['amount'],
            'locked_balance' => $wallet->locked_balance + $data['amount'],
        ]);

        $withdrawal = Withdrawal::create([
            'user_id' => $request->user()->id,
            'amount' => $data['amount'],
            'coin_type' => $data['coin_type'],
            'wallet_address' => $data['wallet_address'],
            'fee' => $fee,
            'net_amount' => $net,
            'status' => 'pending',
        ]);

        Transaction::create([
            'user_id' => $request->user()->id,
            'transaction_id' => (string) \Illuminate\Support\Str::uuid(),
            'type' => 'withdrawal',
            'amount' => $data['amount'],
            'coin_type' => $data['coin_type'],
            'status' => 'pending',
            'description' => 'Withdrawal request created',
        ]);

        return response()->json($withdrawal, 201);
    }
}
