# Crypto Mining Investment Platform - Complete

## Tech Stack
- **Backend**: Laravel 12 + PostgreSQL (Supabase)
- **Frontend**: React (Vite) + Tailwind CSS
- **Auth**: Laravel Sanctum (API tokens)

## Running Servers
- **Backend API**: http://127.0.0.1:8000
- **Frontend**: http://localhost:5173

## Features Implemented

### User Features
1. **Authentication**
   - Register with referral code support
   - Login/Logout
   - Profile management
   - Password change

2. **Dashboard**
   - Total invested overview
   - Total earnings
   - Active plans count

3. **Investment Plans**
   - Browse available plans (BTC, ETH, USDT)
   - Subscribe to plans
   - View plan details (ROI, duration, hash rate)

4. **My Investments**
   - View all subscribed plans
   - Track daily earnings
   - Monitor investment status

5. **Wallets**
   - Multi-currency support (BTC, ETH, USDT)
   - Deposit funds
   - View balance and locked balance

6. **Withdrawals**
   - Request withdrawals
   - Track withdrawal status
   - View fee structure

7. **Transactions**
   - Complete transaction history
   - Filter by type (deposit, withdrawal, investment, earnings)

8. **Referrals**
   - Unique referral code
   - Track referred users
   - View commission earnings
   - Copy referral code

### Admin Features
1. **Admin Dashboard**
   - Total users count
   - Platform total invested
   - Total earnings generated
   - Pending withdrawals count

2. **User Management**
   - View all users
   - Suspend/Activate accounts
   - View user details

3. **Withdrawal Management**
   - Approve/Reject pending withdrawals
   - Add transaction hash
   - Add rejection notes

## Database Schema
- users (with referral system)
- investment_plans
- investments
- wallets
- withdrawals
- transactions
- referrals
- kyc_verifications

## Seeded Data
3 Investment Plans:
- Starter BTC (0.8% daily, 30 days)
- Pro ETH (1.2% daily, 60 days)
- USDT Stable (0.5% daily, 90 days)

## API Endpoints

### Public
- POST /api/register
- POST /api/login
- GET /api/investment-plans

### Authenticated
- POST /api/logout
- GET /api/profile
- PUT /api/profile
- POST /api/change-password
- GET /api/dashboard/stats
- POST /api/investments
- GET /api/investments
- GET /api/wallets
- POST /api/wallets/deposit
- POST /api/withdrawals
- GET /api/withdrawals
- GET /api/transactions
- GET /api/referrals
- GET /api/referrals/stats

### Admin
- GET /api/admin/dashboard/stats
- GET /api/admin/users
- PUT /api/admin/users/{id}/status
- PUT /api/admin/users/{id}/balance
- GET /api/admin/withdrawals/pending
- PUT /api/admin/withdrawals/{id}/approve
- PUT /api/admin/withdrawals/{id}/reject

## Mobile Responsive
- Responsive navigation
- Flexible layouts for mobile/tablet/desktop
- Dark mode support (system preference)

## Next Steps (Optional Enhancements)
- KYC verification UI and backend
- Real-time crypto price ticker
- Charts/graphs for earnings
- Email notifications
- Two-factor authentication
- Payment gateway integration
- Mobile app (React Native)
