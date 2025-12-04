<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\InvestmentPlanController;
use App\Http\Controllers\Api\InvestmentController;
use App\Http\Controllers\Api\WalletController;
use App\Http\Controllers\Api\WithdrawalController;
use App\Http\Controllers\Api\TransactionController;
use App\Http\Controllers\Api\ReferralController;
use App\Http\Controllers\Api\Admin\AdminController;
use App\Http\Controllers\Api\Admin\UserManagementController;
use App\Http\Controllers\Api\Admin\WithdrawalManagementController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// Public routes
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::get('/investment-plans', [InvestmentPlanController::class, 'index']);
Route::get('/investment-plans/{id}', [InvestmentPlanController::class, 'show']);

// Protected routes
Route::middleware('auth:sanctum')->group(function () {
    // Auth
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/profile', [AuthController::class, 'profile']);
    Route::put('/profile', [AuthController::class, 'updateProfile']);
    Route::post('/change-password', [AuthController::class, 'changePassword']);
    
    // Dashboard
    Route::get('/dashboard/stats', [InvestmentController::class, 'dashboardStats']);
    
    // Investments
    Route::post('/investments', [InvestmentController::class, 'store']);
    Route::get('/investments', [InvestmentController::class, 'index']);
    Route::get('/investments/{id}', [InvestmentController::class, 'show']);
    
    // Wallets
    Route::get('/wallets', [WalletController::class, 'index']);
    Route::post('/wallets/deposit', [WalletController::class, 'deposit']);
    
    // Withdrawals
    Route::post('/withdrawals', [WithdrawalController::class, 'store']);
    Route::get('/withdrawals', [WithdrawalController::class, 'index']);
    Route::get('/withdrawals/{id}', [WithdrawalController::class, 'show']);
    
    // Transactions
    Route::get('/transactions', [TransactionController::class, 'index']);
    
    // Referrals
    Route::get('/referrals', [ReferralController::class, 'index']);
    Route::get('/referrals/stats', [ReferralController::class, 'stats']);
});

// Admin routes
Route::middleware(['auth:sanctum', 'admin'])->prefix('admin')->group(function () {
    // Dashboard
    Route::get('/dashboard/stats', [AdminController::class, 'dashboardStats']);
    
    // Users
    Route::get('/users', [UserManagementController::class, 'index']);
    Route::get('/users/{id}', [UserManagementController::class, 'show']);
    Route::put('/users/{id}/status', [UserManagementController::class, 'updateStatus']);
    Route::put('/users/{id}/balance', [UserManagementController::class, 'updateBalance']);
    
    // Investment Plans
    Route::post('/investment-plans', [InvestmentPlanController::class, 'store']);
    Route::put('/investment-plans/{id}', [InvestmentPlanController::class, 'update']);
    Route::delete('/investment-plans/{id}', [InvestmentPlanController::class, 'destroy']);
    
    // Withdrawals
    Route::get('/withdrawals/pending', [WithdrawalManagementController::class, 'pending']);
    Route::put('/withdrawals/{id}/approve', [WithdrawalManagementController::class, 'approve']);
    Route::put('/withdrawals/{id}/reject', [WithdrawalManagementController::class, 'reject']);
    
    // Transactions
    Route::get('/transactions', [AdminController::class, 'allTransactions']);
});
