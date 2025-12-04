<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Wallet; use App\Models\Transaction; use Illuminate\Http\Request;

class WalletController extends Controller
{
    public function index(Request $request)
    {
        $wallets = Wallet::where('user_id', $request->user()->id)->get();
        return response()->json($wallets);
    }

    public function deposit(Request $request)
    {
        $data = $request->validate([
            'coin_type' => 'required|string',
            'amount' => 'required|numeric|min:0.00000001',
            'wallet_address' => 'nullable|string',
        ]);

        $wallet = Wallet::firstOrCreate([
            'user_id' => $request->user()->id,
            'coin_type' => $data['coin_type'],
        ], [
            'balance' => 0,
            'locked_balance' => 0,
        ]);

        $wallet->update([
            'balance' => $wallet->balance + $data['amount'],
            'wallet_address' => $data['wallet_address'] ?? $wallet->wallet_address,
        ]);

        Transaction::create([
            'user_id' => $request->user()->id,
            'transaction_id' => (string) \Illuminate\Support\Str::uuid(),
            'type' => 'deposit',
            'amount' => $data['amount'],
            'coin_type' => $data['coin_type'],
            'status' => 'completed',
            'description' => 'Manual deposit',
        ]);

        return response()->json($wallet);
    }
}
