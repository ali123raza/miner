import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import UserLayout from '../components/UserLayout';
import api from '../lib/api';
import { formatCurrency } from '../lib/utils';

export default function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    api.get('/dashboard/stats')
      .then(({ data }) => {
        setStats(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Dashboard error:', err);
        setError('Failed to load dashboard stats');
        setLoading(false);
      });
  }, [navigate]);

  if (loading) {
    return (
      <UserLayout>
        <div className="flex-center min-h-[60vh]">
          <div className="text-center">
            <div className="spinner mx-auto mb-4"></div>
            <p className="text-gray-400">Loading dashboard...</p>
          </div>
        </div>
      </UserLayout>
    );
  }

  if (error) {
    return (
      <UserLayout>
        <div className="flex-center min-h-[60vh]">
          <div className="text-center">
            <div className="text-6xl mb-4">⚠️</div>
            <p className="text-red-400">{error}</p>
          </div>
        </div>
      </UserLayout>
    );
  }

  return (
    <UserLayout>
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold gradient-text mb-2">
          Welcome Back! 👋
        </h1>
        <p className="text-gray-400">Here's what's happening with your investments</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="stat-card">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-gray-400 mb-1">Total Invested</p>
              <h3 className="text-3xl font-bold text-white">
                ${formatCurrency(stats?.totalInvested || 0)}
              </h3>
            </div>
            <div className="text-4xl">💰</div>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="badge badge-primary">Active</span>
            <span className="text-gray-500">Lifetime investment</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-gray-400 mb-1">Total Earned</p>
              <h3 className="text-3xl font-bold text-green-400">
                ${formatCurrency(stats?.totalEarned || 0)}
              </h3>
            </div>
            <div className="text-4xl">📈</div>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="badge badge-success">Growing</span>
            <span className="text-gray-500">Total earnings</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-gray-400 mb-1">Active Plans</p>
              <h3 className="text-3xl font-bold text-purple-400">
                {stats?.activePlans || 0}
              </h3>
            </div>
            <div className="text-4xl">⚡</div>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="badge badge-primary">Live</span>
            <span className="text-gray-500">Mining now</span>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="glass rounded-2xl p-4 md:p-6 mb-8">
        <h2 className="text-lg md:text-xl font-bold mb-4 flex items-center gap-2">
          <span>⚡</span>
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          <button
            onClick={() => navigate('/plans')}
            className="btn-primary flex flex-col items-center justify-center py-6 gap-2 md:gap-3"
          >
            <span className="text-2xl md:text-3xl">💎</span>
            <span className="text-sm md:text-base">Browse Plans</span>
          </button>
          <button
            onClick={() => navigate('/wallets')}
            className="btn-secondary flex flex-col items-center justify-center py-6 gap-2 md:gap-3"
          >
            <span className="text-2xl md:text-3xl">👛</span>
            <span className="text-sm md:text-base">My Wallets</span>
          </button>
          <button
            onClick={() => navigate('/withdrawals')}
            className="btn-secondary flex flex-col items-center justify-center py-6 gap-2 md:gap-3"
          >
            <span className="text-2xl md:text-3xl">💸</span>
            <span className="text-sm md:text-base">Withdraw</span>
          </button>
          <button
            onClick={() => navigate('/referrals')}
            className="btn-secondary flex flex-col items-center justify-center py-6 gap-2 md:gap-3"
          >
            <span className="text-2xl md:text-3xl">👥</span>
            <span className="text-sm md:text-base">Referrals</span>
          </button>
        </div>
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        <div className="glass rounded-2xl p-6">
          <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
            <span>📊</span>
            Investment Overview
          </h3>
          <p className="text-gray-400 mb-4">
            Track your active investments and earnings in real-time. View detailed analytics and performance metrics.
          </p>
          <button
            onClick={() => navigate('/investments')}
            className="btn-primary"
          >
            View Investments →
          </button>
        </div>

        <div className="glass rounded-2xl p-6">
          <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
            <span>🎁</span>
            Earn More with Referrals
          </h3>
          <p className="text-gray-400 mb-4">
            Invite friends and earn commission on their investments. Share your unique referral code now!
          </p>
          <button
            onClick={() => navigate('/referrals')}
            className="btn-success"
          >
            Get Referral Code →
          </button>
        </div>
      </div>
    </UserLayout>
  );
}
