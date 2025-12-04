import { useEffect, useState } from 'react';
import UserLayout from '../components/UserLayout';
import api from '../lib/api';
import { formatCurrency, formatDate } from '../lib/utils';

export default function InvestmentsPage() {
  const [investments, setInvestments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/investments')
      .then(({ data }) => {
        setInvestments(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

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
          My Investments 💰
        </h1>
        <p className="text-gray-400">Track your active mining investments</p>
      </div>

      {investments.length === 0 ? (
        <div className="glass rounded-2xl p-12 text-center">
          <div className="text-6xl mb-4">📊</div>
          <h3 className="text-xl font-bold mb-2">No Active Investments</h3>
          <p className="text-gray-400 mb-6">Start investing in mining plans to earn daily returns</p>
          <button
            onClick={() => window.location.href = '/plans'}
            className="btn-primary"
          >
            Browse Plans →
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {investments.map((inv) => (
            <div key={inv.id} className="card">
              {/* Investment Header */}
              <div className="flex-between mb-4">
                <div>
                  <h3 className="text-xl font-bold">{inv.investment_plan?.name}</h3>
                  <p className="text-sm text-gray-400">{inv.investment_plan?.currency}</p>
                </div>
                <span className={`badge badge-${inv.status === 'active' ? 'success' :
                    inv.status === 'completed' ? 'primary' : 'warning'
                  }`}>
                  {inv.status}
                </span>
              </div>

              {/* Investment Amount */}
              <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-lg p-4 mb-4">
                <div className="text-sm text-gray-400 mb-1">Investment Amount</div>
                <div className="text-2xl font-bold">${formatCurrency(inv.amount)}</div>
              </div>

              {/* Earnings */}
              <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-lg p-4 mb-4">
                <div className="text-sm text-gray-400 mb-1">Total Earned</div>
                <div className="text-2xl font-bold text-green-400">${formatCurrency(inv.total_earned)}</div>
              </div>

              {/* Details */}
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Daily ROI</span>
                  <span className="font-semibold">{inv.investment_plan?.daily_roi}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Start Date</span>
                  <span className="font-semibold">{formatDate(inv.start_date)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">End Date</span>
                  <span className="font-semibold">{formatDate(inv.end_date)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </UserLayout>
  );
}
