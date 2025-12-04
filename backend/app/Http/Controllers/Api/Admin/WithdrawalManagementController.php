<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Withdrawal; use App\Models\Wallet; use App\Models\Transaction; use Illuminate\Http\Request;

class WithdrawalManagementController extends Controller
{
    public function pending()
    {
        return response()->json(Withdrawal::where('status', 'pending')->latest()->get());
    }

    public function approve(Request $request, $id)
    {
        $data = $request->validate([
            'tx_hash' => 'nullable|string',
        ]);
        $withdrawal = Withdrawal::findOrFail($id);
        if ($withdrawal->status !== 'pending') {
            return response()->json(['message' => 'Invalid status'], 422);
        }
        $withdrawal->update([
            'status' => 'completed',
            'tx_hash' => $data['tx_hash'] ?? $withdrawal->tx_hash,
            'approved_at' => now(),
            'completed_at' => now(),
        ]);

        $wallet = Wallet::where('user_id', $withdrawal->user_id)->where('coin_type', $withdrawal->coin_type)->first();
        if ($wallet) {
            $wallet->update([
                'locked_balance' => max(0, $wallet->locked_balance - $withdrawal->amount),
            ]);
        }

        Transaction::create([
            'user_id' => $withdrawal->user_id,
            'transaction_id' => (string) \Illuminate\Support\Str::uuid(),
            'type' => 'withdrawal',
            'amount' => $withdrawal->amount,
            'coin_type' => $withdrawal->coin_type,
            'status' => 'completed',
            'description' => 'Withdrawal approved',
            'tx_hash' => $data['tx_hash'] ?? null,
        ]);

        return response()->json($withdrawal);
    }

    public function reject(Request $request, $id)
    {
        $data = $request->validate([
            'reason' => 'nullable|string',
        ]);
        $withdrawal = Withdrawal::findOrFail($id);
        if ($withdrawal->status !== 'pending') {
            return response()->json(['message' => 'Invalid status'], 422);
        }
        $withdrawal->update([
            'status' => 'rejected',
            'admin_note' => $data['reason'] ?? null,
        ]);

        $wallet = Wallet::where('user_id', $withdrawal->user_id)->where('coin_type', $withdrawal->coin_type)->first();
        if ($wallet) {
            $wallet->update([
                'locked_balance' => max(0, $wallet->locked_balance - $withdrawal->amount),
                'balance' => $wallet->balance + $withdrawal->amount,
            ]);
        }

        Transaction::create([
            'user_id' => $withdrawal->user_id,
            'transaction_id' => (string) \Illuminate\Support\Str::uuid(),
            'type' => 'withdrawal',
            'amount' => $withdrawal->amount,
            'coin_type' => $withdrawal->coin_type,
            'status' => 'failed',
            'description' => 'Withdrawal rejected: ' . ($data['reason'] ?? ''),
        ]);

        return response()->json($withdrawal);
    }
}
