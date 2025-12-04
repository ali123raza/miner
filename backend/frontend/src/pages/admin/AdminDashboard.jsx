import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AdminLayout from '../../components/AdminLayout';
import api from '../../lib/api';
import { formatCurrency } from '../../lib/utils';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/dashboard/stats')
      .then(({ data }) => {
        setStats(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex-center min-h-[60vh]">
          <div className="spinner"></div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold gradient-text mb-2">
          Admin Dashboard 🛡️
        </h1>
        <p className="text-gray-400">Manage and monitor platform operations</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="stat-card" style={{ '--gradient-primary': 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)' }}>
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-gray-400 mb-1">Total Users</p>
              <h3 className="text-3xl font-bold text-white">{stats?.users || 0}</h3>
            </div>
            <div className="text-4xl">👥</div>
          </div>
          <Link to="/admin/users" className="text-sm text-orange-400 hover:text-orange-300">
            Manage Users →
          </Link>
        </div>

        <div className="stat-card">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-gray-400 mb-1">Total Invested</p>
              <h3 className="text-3xl font-bold text-green-400">
                ${formatCurrency(stats?.totalInvested || 0)}
              </h3>
            </div>
            <div className="text-4xl">💰</div>
          </div>
          <span className="text-sm badge badge-success">Platform Revenue</span>
        </div>

        <div className="stat-card">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-gray-400 mb-1">Total Earned</p>
              <h3 className="text-3xl font-bold text-purple-400">
                ${formatCurrency(stats?.totalEarned || 0)}
              </h3>
            </div>
            <div className="text-4xl">📈</div>
          </div>
          <span className="text-sm badge badge-primary">User Earnings</span>
        </div>

        <div className="stat-card">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-gray-400 mb-1">Pending Withdrawals</p>
              <h3 className="text-3xl font-bold text-yellow-400">{stats?.pendingWithdrawals || 0}</h3>
            </div>
            <div className="text-4xl">💸</div>
          </div>
          <Link to="/admin/withdrawals" className="text-sm text-yellow-400 hover:text-yellow-300">
            Review Now →
          </Link>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="glass rounded-2xl p-4 md:p-6 mb-8">
        <h2 className="text-lg md:text-xl font-bold mb-4 flex items-center gap-2">
          <span>⚡</span>
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          <Link to="/admin/users" className="btn-primary flex flex-col items-center justify-center py-6 gap-2 md:gap-3">
            <span className="text-2xl md:text-3xl">👥</span>
            <span className="text-sm md:text-base">Manage Users</span>
          </Link>
          <Link to="/admin/withdrawals" className="btn-secondary flex flex-col items-center justify-center py-6 gap-2 md:gap-3">
            <span className="text-2xl md:text-3xl">💸</span>
            <span className="text-sm md:text-base">Withdrawals</span>
          </Link>
          <Link to="/admin/plans" className="btn-secondary flex flex-col items-center justify-center py-6 gap-2 md:gap-3">
            <span className="text-2xl md:text-3xl">💎</span>
            <span className="text-sm md:text-base">Manage Plans</span>
          </Link>
          <Link to="/admin/transactions" className="btn-secondary flex flex-col items-center justify-center py-6 gap-2 md:gap-3">
            <span className="text-2xl md:text-3xl">📝</span>
            <span className="text-sm md:text-base">Transactions</span>
          </Link>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass rounded-2xl p-6">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <span>📊</span>
            Platform Overview
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center py-2 border-b border-white/10">
              <span className="text-gray-400">Active Users</span>
              <span className="font-semibold">{stats?.users || 0}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-white/10">
              <span className="text-gray-400">Platform Investments</span>
              <span className="font-semibold text-green-400">${formatCurrency(stats?.totalInvested || 0)}</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-gray-400">Pending Actions</span>
              <span className="badge badge-warning">{stats?.pendingWithdrawals || 0}</span>
            </div>
          </div>
        </div>

        <div className="glass rounded-2xl p-6">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <span>🎯</span>
            System Status
          </h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-400">All systems operational</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-400">Database connected</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-400">API responsive</span>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
