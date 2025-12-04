import { useEffect, useState } from 'react';
import UserLayout from '../components/UserLayout';
import api from '../lib/api';
import { formatCrypto, formatDate, getStatusColor } from '../lib/utils';

export default function WithdrawalsPage() {
  const [withdrawals, setWithdrawals] = useState([]);
  const [wallets, setWallets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ currency: 'BTC', amount: '', wallet_address: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    Promise.all([
      api.get('/withdrawals'),
      api.get('/wallets')
    ]).then(([{ data: wData }, { data: walletsData }]) => {
      setWithdrawals(wData);
      setWallets(walletsData);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);

    try {
      await api.post('/withdrawals', {
        currency: form.currency,
        amount: parseFloat(form.amount),
        wallet_address: form.wallet_address
      });
      alert('Withdrawal request submitted successfully!');
      setShowModal(false);
      setForm({ currency: 'BTC', amount: '', wallet_address: '' });

      // Reload withdrawals
      const { data } = await api.get('/withdrawals');
      setWithdrawals(data);
    } catch (err) {
      alert(err?.response?.data?.message || 'Withdrawal failed');
    } finally {
      setSubmitting(false);
    }
  }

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
      <div className="mb-8 flex-between">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold gradient-text mb-2">
            Withdrawals 💸
          </h1>
          <p className="text-gray-400">Request and manage your withdrawals</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary">
          💸 New Withdrawal
        </button>
      </div>

      {/* Withdrawal Request Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="p-6">
              <div className="flex-between mb-6">
                <h2 className="text-2xl font-bold">Request Withdrawal</h2>
                <button onClick={() => setShowModal(false)} className="text-2xl text-gray-400 hover:text-white">
                  ✕
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label className="block text-sm font-medium">Currency</label>
                  <select
                    value={form.currency}
                    onChange={(e) => setForm({ ...form, currency: e.target.value })}
                    className="input"
                  >
                    <option value="BTC">Bitcoin (BTC)</option>
                    <option value="ETH">Ethereum (ETH)</option>
                    <option value="USDT">Tether (USDT)</option>
                  </select>
                </div>

                {/* Show available balance */}
                {wallets.find(w => w.currency === form.currency) && (
                  <div className="glass rounded-lg p-4">
                    <div className="text-sm text-gray-400 mb-1">Available Balance</div>
                    <div className="text-xl font-bold text-green-400">
                      {formatCrypto(wallets.find(w => w.currency === form.currency)?.balance || 0)}
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <label className="block text-sm font-medium">Amount</label>
                  <input
                    type="number"
                    step="0.00000001"
                    value={form.amount}
                    onChange={(e) => setForm({ ...form, amount: e.target.value })}
                    placeholder="0.00000000"
                    className="input"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium">Wallet Address</label>
                  <input
                    type="text"
                    value={form.wallet_address}
                    onChange={(e) => setForm({ ...form, wallet_address: e.target.value })}
                    placeholder="Enter destination wallet address"
                    className="input"
                    required
                  />
                </div>

                <div className="bg-yellow-500/20 border border-yellow-500/30 rounded-lg p-4 text-sm text-yellow-200">
                  <strong>Note:</strong> Withdrawal requests are processed within 24 hours. Network fees may apply.
                </div>

                <button type="submit" disabled={submitting} className="btn-primary w-full justify-center">
                  {submitting ? (
                    <>
                      <div className="spinner w-5 h-5 border-2"></div>
                      Processing...
                    </>
                  ) : (
                    'Submit Withdrawal Request'
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Withdrawals List */}
      {withdrawals.length === 0 ? (
        <div className="glass rounded-2xl p-12 text-center">
          <div className="text-6xl mb-4">💸</div>
          <h3 className="text-xl font-bold mb-2">No Withdrawals Yet</h3>
          <p className="text-gray-400 mb-6">Request your first withdrawal to get started</p>
          <button onClick={() => setShowModal(true)} className="btn-primary">
            Request Withdrawal
          </button>
        </div>
      ) : (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Currency</th>
                <th>Amount</th>
                <th>Wallet Address</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {withdrawals.map((w) => (
                <tr key={w.id}>
                  <td className="font-mono text-sm">#{w.id}</td>
                  <td className="font-semibold">{w.currency}</td>
                  <td className="font-bold text-yellow-400">{formatCrypto(w.amount)}</td>
                  <td className="font-mono text-xs">
                    {w.wallet_address.substring(0, 10)}...{w.wallet_address.substring(w.wallet_address.length - 6)}
                  </td>
                  <td>
                    <span className={`badge badge-${getStatusColor(w.status)}`}>
                      {w.status}
                    </span>
                  </td>
                  <td className="text-sm">{formatDate(w.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </UserLayout>
  );
}
