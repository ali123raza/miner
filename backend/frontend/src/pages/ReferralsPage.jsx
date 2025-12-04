import { useEffect, useState } from 'react';
import UserLayout from '../components/UserLayout';
import api from '../lib/api';
import { formatCurrency, copyToClipboard } from '../lib/utils';

export default function ReferralsPage() {
  const [referrals, setReferrals] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/referrals'),
      api.get('/referrals/stats')
    ]).then(([{ data: refData }, { data: statsData }]) => {
      setReferrals(refData);
      setStats(statsData);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const handleCopy = async () => {
    if (stats?.referral_code) {
      const success = await copyToClipboard(stats.referral_code);
      if (success) {
        alert('Referral code copied to clipboard!');
      }
    }
  };

  if (loading) {
    return (
      <UserLayout>
        <div className="flex-center min-h-[60vh]">
          <div className="spinner"></div>
        </div>
      </UserLayout>
    );
  }

  return (
    <UserLayout>
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold gradient-text mb-2">
          Referrals 👥
        </h1>
        <p className="text-gray-400">Invite friends and earn commission</p>
      </div>

      {/* Referral Code Section */}
      <div className="glass rounded-2xl p-8 mb-8 text-center">
        <h2 className="text-2xl font-bold mb-4">Your Referral Code</h2>
        <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-lg p-6 mb-4">
          <div className="text-4xl font-bold gradient-text mb-2">
            {stats?.referral_code || 'LOADING...'}
          </div>
          <p className="text-gray-400 text-sm">Share this code with friends</p>
        </div>
        <button onClick={handleCopy} className="btn-primary">
          📋 Copy Code
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="stat-card">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-gray-400 mb-1">Total Referrals</p>
              <h3 className="text-3xl font-bold text-white">{referrals.length}</h3>
            </div>
            <div className="text-4xl">👥</div>
          </div>
          <span className="text-sm text-gray-500">People you referred</span>
        </div>

        <div className="stat-card">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-gray-400 mb-1">Total Commission</p>
              <h3 className="text-3xl font-bold text-green-400">
                ${formatCurrency(stats?.total_commission || 0)}
              </h3>
            </div>
            <div className="text-4xl">💰</div>
          </div>
          <span className="text-sm text-gray-500">Lifetime earnings</span>
        </div>

        <div className="stat-card">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-gray-400 mb-1">Active Referrals</p>
              <h3 className="text-3xl font-bold text-purple-400">
                {referrals.filter(r => r.referred_user?.status === 'active').length}
              </h3>
            </div>
            <div className="text-4xl">⚡</div>
          </div>
          <span className="text-sm text-gray-500">Currently active</span>
        </div>
      </div>

      {/* Referrals List */}
      <div className="glass rounded-2xl p-6">
        <h3 className="text-xl font-bold mb-4">Your Referrals</h3>
        {referrals.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🎁</div>
            <h4 className="text-lg font-bold mb-2">No Referrals Yet</h4>
            <p className="text-gray-400 mb-6">Start sharing your code to earn commission</p>
          </div>
        ) : (
          <div className="space-y-3">
            {referrals.map((ref, index) => (
              <div key={ref.id} className="glass rounded-lg p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex-center text-white font-bold">
                    {ref.referred_user?.name?.charAt(0) || 'U'}
                  </div>
                  <div>
                    <div className="font-semibold">{ref.referred_user?.name || 'User'}</div>
                    <div className="text-xs text-gray-500">{ref.referred_user?.email || 'N/A'}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-green-400">
                    ${formatCurrency(ref.commission_earned || 0)}
                  </div>
                  <div className="text-xs text-gray-500">Total Commission</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </UserLayout>
  );
}
