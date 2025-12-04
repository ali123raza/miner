<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\User; use App\Models\Transaction; use Illuminate\Http\Request;

class UserManagementController extends Controller
{
    public function index()
    {
        return response()->json(User::latest()->paginate(50));
    }

    public function show($id)
    {
        return response()->json(User::with(['wallets', 'kycVerification'])->findOrFail($id));
    }

    public function updateStatus(Request $request, $id)
    {
        $data = $request->validate([
            'status' => 'required|in:active,suspended,banned',
        ]);
        $user = User::findOrFail($id);
        $user->update(['status' => $data['status']]);
        return response()->json($user);
    }

    public function updateBalance(Request $request, $id)
    {
        $data = $request->validate([
            'amount' => 'required|numeric',
            'coin_type' => 'required|string',
        ]);
        $user = User::findOrFail($id);
        $user->update(['balance' => $user->balance + $data['amount']]);

        Transaction::create([
            'user_id' => $user->id,
            'transaction_id' => (string) \Illuminate\Support\Str::uuid(),
            'type' => 'deposit',
            'amount' => $data['amount'],
            'coin_type' => $data['coin_type'],
            'status' => 'completed',
            'description' => 'Admin balance adjustment',
        ]);

        return response()->json($user);
    }
}
