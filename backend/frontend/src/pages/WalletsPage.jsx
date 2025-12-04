import { useEffect, useState } from 'react';
import UserLayout from '../components/UserLayout';
import api from '../lib/api';
import { formatCrypto, getCryptoColor } from '../lib/utils';

export default function WalletsPage() {
  const [wallets, setWallets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showDeposit, setShowDeposit] = useState(false);
  const [form, setForm] = useState({ currency: 'BTC', amount: '', wallet_address: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadWallets();
  }, []);

  function loadWallets() {
    api.get('/wallets')
      .then(({ data }) => {
        setWallets(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }

  async function handleDeposit(e) {
    e.preventDefault();
    setSubmitting(true);

    try {
      await api.post('/wallets/deposit', {
        coin_type: form.currency,
        amount: form.amount,
        wallet_address: form.wallet_address
      });
      alert('Deposit request submitted successfully!');
      setShowDeposit(false);
      setForm({ currency: 'BTC', amount: '', wallet_address: '' });
      loadWallets();
    } catch (err) {
      alert(err?.response?.data?.message || 'Deposit failed');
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
            My Wallets 👛
          </h1>
          <p className="text-gray-400">Manage your crypto balances</p>
        </div>
        <button onClick={() => setShowDeposit(!showDeposit)} className="btn-primary">
          {showDeposit ? '✕ Close' : '💰 Deposit'}
        </button>
      </div>

      {/* Deposit Modal */}
      {showDeposit && (
        <div className="glass rounded-2xl p-6 mb-8">
          <h3 className="text-xl font-bold mb-4">Make a Deposit</h3>
          <form onSubmit={handleDeposit} className="space-y-4">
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
              <label className="block text-sm font-medium">Your Wallet Address (Optional)</label>
              <input
                type="text"
                value={form.wallet_address}
                onChange={(e) => setForm({ ...form, wallet_address: e.target.value })}
                placeholder="Enter your wallet address"
                className="input"
              />
            </div>

            <button type="submit" disabled={submitting} className="btn-success w-full justify-center">
              {submitting ? (
                <>
                  <div className="spinner w-5 h-5 border-2"></div>
                  Processing...
                </>
              ) : (
                'Submit Deposit'
              )}
            </button>
          </form>
        </div>
      )}

      {/* Wallets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {wallets.length === 0 ? (
          <div className="col-span-3 glass rounded-2xl p-12 text-center">
            <div className="text-6xl mb-4">👛</div>
            <h3 className="text-xl font-bold mb-2">No Wallets Yet</h3>
            <p className="text-gray-400 mb-6">Make your first deposit to get started</p>
            <button onClick={() => setShowDeposit(true)} className="btn-primary">
              Make Deposit
            </button>
          </div>
        ) : (
          wallets.map((wallet) => (
            <div key={wallet.id} className="card">
              {/* Currency Icon */}
              <div className="flex-between mb-6">
                <div>
                  <div className="text-3xl mb-2" style={{ color: getCryptoColor(wallet.currency) }}>
                    {wallet.currency === 'BTC' ? '₿' : wallet.currency === 'ETH' ? 'Ξ' : '₮'}
                  </div>
                  <h3 className="text-xl font-bold">{wallet.currency}</h3>
                  <p className="text-sm text-gray-400">
                    {wallet.currency === 'BTC' ? 'Bitcoin' : wallet.currency === 'ETH' ? 'Ethereum' : 'Tether'}
                  </p>
                </div>
                <span className="badge badge-success">Active</span>
              </div>

              {/* Balance */}
              <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-lg p-4 mb-4">
                <div className="text-sm text-gray-400 mb-1">Available Balance</div>
                <div className="text-2xl font-bold text-green-400">
                  {formatCrypto(wallet.balance)}
                </div>
              </div>

              {/* Locked Balance */}
              <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 rounded-lg p-4">
                <div className="text-sm text-gray-400 mb-1">Locked Balance</div>
                <div className="text-xl font-bold text-yellow-400">
                  {formatCrypto(wallet.locked_balance)}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </UserLayout>
  );
}
