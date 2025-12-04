# Quick Start Guide

## Testing the Application

### Creating User and Admin Accounts

1. **Access the frontend**: Open http://localhost:5173

2. **Register a new user**:
   - Click "Create Account" on login page
   - Fill in details (name, email, password)
   - Submit to create account
   - You'll be automatically logged in

3. **Make user an admin**:
   ```bash
   # Connect to your database and run:
   UPDATE users SET role = 'admin' WHERE email = 'your@email.com';
   ```

4. **Login as admin**:
   - Go to http://localhost:5173/admin/login
   - Login with admin credentials
   - Access admin dashboard

### User Features to Test

✅ **Dashboard** - View investment stats
✅ **Plans** - Browse and subscribe to investment plans
✅ **Investments** - Track active investments
✅ **Wallets** - Manage crypto wallets
✅ **Withdrawals** - Request withdrawals
✅ **Referrals** - View referral code and earnings
✅ **Transactions** - Complete transaction history

### Admin Features to Test

✅ **Dashboard** - Platform overview
✅ **Users** - Manage users (suspend/activate)
✅ **Withdrawals** - Approve/reject pending withdrawals
✅ **Plans** - Create/edit/delete investment plans
✅ **Transactions** - View all platform transactions

## Quick Database Setup

If you need test data:

```bash
cd backend
php artisan migrate:fresh --seed
```

This will:
- Reset database
- Create tables
- Add 3 investment plans (BTC, ETH, USDT)

## Troubleshooting

**401 Errors**: 
- Now handled automatically
- You'll be redirected to login
- Authentication state is cleared

**Can't login**:
- Ensure backend is running (port 8000)
- Check database connection in `.env`
- Verify migrations are run

**Admin access denied**:
- Ensure user role is set to 'admin' in database
- Use admin login at `/admin/login`

## Default Test Users

After seeding, create test accounts:

**Regular User**: Register at `/register`
**Admin**: Update any user's role to 'admin' in database

---

Happy testing! 🚀
