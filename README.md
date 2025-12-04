# Crypto Mining Investment Platform

A full-stack crypto mining investment platform built with Laravel, PostgreSQL (Supabase), and React.

## Tech Stack

- **Backend**: Laravel 12 + PostgreSQL (Supabase)
- **Frontend**: React (Vite) + Tailwind CSS + React Router
- **Authentication**: Laravel Sanctum (API tokens)

## Quick Start

### Run Both Frontend & Backend with Single Command

```bash
npm run dev
```

This will start:
- Laravel API server at `http://127.0.0.1:8000`
- React frontend at `http://localhost:5173`

### Individual Commands

```bash
# Run backend only
npm run backend

# Run frontend only
npm run frontend

# Install all dependencies (Laravel + React)
npm run install:all
```

## Manual Setup (First Time)

1. **Install Dependencies**
```bash
cd backend
composer install
cd frontend
npm install
```

2. **Configure Environment**
The `.env` file is already configured with Supabase PostgreSQL:
```
DB_CONNECTION=pgsql
DB_HOST=aws-1-ap-southeast-1.pooler.supabase.com
DB_PORT=5432
DB_DATABASE=postgres
DB_USERNAME=postgres.fcrkexngxmixxzrrafny
DB_PASSWORD=Miner8621772
```

3. **Run Migrations & Seeders**
```bash
cd backend
php artisan migrate
php artisan db:seed
```

4. **Start Development**
```bash
# From root directory
npm run dev
```

## Features

### User Dashboard
- ✅ Register/Login with referral code support
- ✅ View investment dashboard (total invested, earned, active plans)
- ✅ Browse and subscribe to mining plans
- ✅ Multi-currency wallets (BTC, ETH, USDT)
- ✅ Deposit and withdrawal management
- ✅ Transaction history
- ✅ Referral system with commission tracking

### Admin Dashboard
- ✅ Platform analytics
- ✅ User management (suspend/activate)
- ✅ Withdrawal approval system
- ✅ Investment plan management

## API Endpoints

### Public
- `POST /api/register` - User registration
- `POST /api/login` - User login
- `GET /api/investment-plans` - List all plans

### Authenticated (User)
- `GET /api/dashboard/stats` - Dashboard statistics
- `POST /api/investments` - Subscribe to plan
- `GET /api/wallets` - User wallets
- `POST /api/wallets/deposit` - Make deposit
- `POST /api/withdrawals` - Request withdrawal
- `GET /api/referrals` - Referral list
- `GET /api/transactions` - Transaction history

### Admin Only
- `GET /api/admin/dashboard/stats` - Admin analytics
- `GET /api/admin/users` - All users
- `PUT /api/admin/users/{id}/status` - Update user status
- `GET /api/admin/withdrawals/pending` - Pending withdrawals
- `PUT /api/admin/withdrawals/{id}/approve` - Approve withdrawal
- `PUT /api/admin/withdrawals/{id}/reject` - Reject withdrawal

## Database Schema

- **users** - User accounts with referral system
- **investment_plans** - Mining plans (BTC, ETH, USDT)
- **investments** - User subscriptions
- **wallets** - Multi-currency wallets
- **withdrawals** - Withdrawal requests
- **transactions** - All transaction history
- **referrals** - Referral relationships
- **kyc_verifications** - KYC documents

## Seeded Investment Plans

1. **Starter BTC** - 0.8% daily ROI, 30 days
2. **Pro ETH** - 1.2% daily ROI, 60 days
3. **USDT Stable** - 0.5% daily ROI, 90 days

## Default Credentials

After running seeders, you can create an account or manually set a user as admin:

```sql
UPDATE users SET role = 'admin' WHERE email = 'your@email.com';
```

## Project Structure

```
miner/
├── backend/                 # Laravel API
│   ├── app/
│   │   ├── Http/Controllers/Api/
│   │   └── Models/
│   ├── database/
│   │   ├── migrations/
│   │   └── seeders/
│   ├── routes/
│   │   └── api.php
│   └── frontend/           # React App
│       ├── src/
│       │   ├── pages/
│       │   ├── lib/
│       │   └── App.jsx
│       └── package.json
└── package.json            # Root commands
```

## Mobile & Dark Mode

- ✅ Fully responsive design
- ✅ Mobile-friendly navigation
- ✅ Dark mode support (system preference)

## Development

- Backend runs on port 8000
- Frontend runs on port 5173
- CORS configured for localhost:5173
- Sanctum stateful domains configured

## Production Deployment

1. Update `.env` for production database
2. Set `APP_ENV=production`
3. Run `php artisan config:cache`
4. Run `npm run build` in frontend directory
5. Serve built files with Laravel or separate hosting

## License

MIT
