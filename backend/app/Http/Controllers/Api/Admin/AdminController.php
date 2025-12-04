<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\User; use App\Models\Investment; use App\Models\Transaction; use App\Models\Withdrawal; use Illuminate\Http\Request;

class AdminController extends Controller
{
    public function dashboardStats()
    {
        $users = User::count();
        $totalInvested = Investment::sum('amount');
        $totalEarned = Investment::sum('total_earned');
        $pendingWithdrawals = Withdrawal::where('status', 'pending')->count();
        $transactions = Transaction::count();

        return response()->json([
            'users' => $users,
            'totalInvested' => $totalInvested,
            'totalEarned' => $totalEarned,
            'pendingWithdrawals' => $pendingWithdrawals,
            'transactions' => $transactions,
        ]);
    }

    public function allTransactions()
    {
        $transactions = Transaction::with('user:id,name,email')
            ->latest()
            ->get();
        
        return response()->json($transactions);
    }
}
