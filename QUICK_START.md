# Quick Start Guide

## 🚀 Run Everything with One Command

```bash
npm run dev
```

That's it! This single command will:
- ✅ Start Laravel backend at `http://127.0.0.1:8000`
- ✅ Start React frontend at `http://localhost:5173`

## 📋 What's Running

### Backend (Laravel)
- API server on port 8000
- Connected to Supabase PostgreSQL
- All API routes ready at `/api/*`

### Frontend (React)
- Vite dev server on port 5173
- Hot reload enabled
- Configured to call backend API

## 🌐 Access the Platform

1. **Open your browser**: http://localhost:5173
2. **Register a new account** or login
3. **Explore the features**:
   - Browse investment plans
   - Make deposits
   - Subscribe to plans
   - Track investments
   - Use referral system

## 🛑 Stop Both Servers

Press `Ctrl+C` in the terminal where you ran `npm run dev`

## 🔧 Alternative Commands

```bash
# Run backend only
npm run backend

# Run frontend only
npm run frontend

# Install all dependencies (first time setup)
npm run install:all
```

## 📝 First Time Setup

If this is your first time running the project:

```bash
# 1. Install dependencies
npm run install:all

# 2. Run migrations (if not done)
cd backend
php artisan migrate
php artisan db:seed

# 3. Start development
cd ..
npm run dev
```

## 🔑 Admin Access

To access admin features, you need to set a user as admin in the database:

```sql
UPDATE users SET role = 'admin' WHERE email = 'your@email.com';
```

Then login and navigate to `/admin`

## 🎯 Available Features

### User
- ✅ Dashboard with stats
- ✅ Investment plans
- ✅ Multi-currency wallets
- ✅ Withdrawals
- ✅ Referral system
- ✅ Transaction history

### Admin
- ✅ Platform analytics
- ✅ User management
- ✅ Withdrawal approvals
- ✅ Plan management

## 📱 Mobile Responsive

The entire platform is mobile-responsive and supports dark mode based on system preferences.

## 💡 Tips

- Both servers auto-reload on code changes
- API is accessible at `http://127.0.0.1:8000/api/*`
- Check `README.md` for complete documentation
- See `PLATFORM_SUMMARY.md` for feature details

## ❓ Troubleshooting

**Port already in use?**
- Backend: Change port in backend by running `php artisan serve --port=8001`
- Frontend: Change port in `backend/frontend/vite.config.js`

**Connection issues?**
- Check if both servers are running
- Verify CORS settings in `backend/config/cors.php`
- Ensure database connection in `backend/.env`

Enjoy building! 🎉
