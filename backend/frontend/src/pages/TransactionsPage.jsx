import { useEffect, useState } from 'react';
import UserLayout from '../components/UserLayout';
import api from '../lib/api';
import { formatCurrency, formatDate, getTransactionTypeColor } from '../lib/utils';

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    api.get('/transactions')
      .then(({ data }) => {
        setTransactions(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filteredTransactions = filter === 'all'
    ? transactions
    : transactions.filter(t => t.type === filter);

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
          Transaction History 📝
        </h1>
        <p className="text-gray-400">Track all your financial activities</p>
      </div>

      {/* Filters */}
      <div className="glass rounded-lg p-4 mb-6">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg transition-all ${filter === 'all'
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
                : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('deposit')}
            className={`px-4 py-2 rounded-lg transition-all ${filter === 'deposit'
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
                : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }`}
          >
            Deposits
          </button>
          <button
            onClick={() => setFilter('withdrawal')}
            className={`px-4 py-2 rounded-lg transition-all ${filter === 'withdrawal'
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
                : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }`}
          >
            Withdrawals
          </button>
          <button
            onClick={() => setFilter('investment')}
            className={`px-4 py-2 rounded-lg transition-all ${filter === 'investment'
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
                : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }`}
          >
            Investments
          </button>
          <button
            onClick={() => setFilter('earning')}
            className={`px-4 py-2 rounded-lg transition-all ${filter === 'earning'
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
                : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }`}
          >
            Earnings
          </button>
        </div>
      </div>

      {/* Transactions List */}
      {filteredTransactions.length === 0 ? (
        <div className="glass rounded-2xl p-12 text-center">
          <div className="text-6xl mb-4">📝</div>
          <h3 className="text-xl font-bold mb-2">No Transactions</h3>
          <p className="text-gray-400">Your transaction history will appear here</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Type</th>
                <th>Currency</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((tx) => (
                <tr key={tx.id}>
                  <td className="font-mono text-sm">#{tx.id}</td>
                  <td>
                    <span className={`badge badge-${getTransactionTypeColor(tx.type)}`}>
                      {tx.type}
                    </span>
                  </td>
                  <td className="font-semibold">{tx.currency}</td>
                  <td className={`font-bold ${tx.type === 'deposit' || tx.type === 'earning' || tx.type === 'referral_commission'
                      ? 'text-green-400'
                      : 'text-red-400'
                    }`}>
                    {tx.type === 'deposit' || tx.type === 'earning' || tx.type === 'referral_commission' ? '+' : '-'}
                    ${formatCurrency(tx.amount)}
                  </td>
                  <td>
                    <span className={`badge badge-${tx.status === 'completed' ? 'success' :
                        tx.status === 'pending' ? 'warning' : 'error'
                      }`}>
                      {tx.status}
                    </span>
                  </td>
                  <td className="text-sm">{formatDate(tx.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </UserLayout>
  );
}
