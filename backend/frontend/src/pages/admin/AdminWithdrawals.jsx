import { useEffect, useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import api from '../../lib/api';
import { formatCrypto, formatDate } from '../../lib/utils';

export default function AdminWithdrawals() {
  const [withdrawals, setWithdrawals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedWithdrawal, setSelectedWithdrawal] = useState(null);
  const [action, setAction] = useState('');
  const [txHash, setTxHash] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadWithdrawals();
  }, []);

  const loadWithdrawals = () => {
    api.get('/admin/withdrawals/pending')
      .then(({ data }) => {
        setWithdrawals(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  const handleAction = async (withdrawal, actionType) => {
    setSelectedWithdrawal(withdrawal);
    setAction(actionType);
    setTxHash('');
    setNotes('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      if (action === 'approve') {
        await api.put(`/admin/withdrawals/${selectedWithdrawal.id}/approve`, {
          transaction_hash: txHash
        });
        alert('Withdrawal approved successfully!');
      } else {
        await api.put(`/admin/withdrawals/${selectedWithdrawal.id}/reject`, {
          notes: notes
        });
        alert('Withdrawal rejected successfully!');
      }
      setSelectedWithdrawal(null);
      setAction('');
      loadWithdrawals();
    } catch (err) {
      alert(err?.response?.data?.message || 'Operation failed');
    } finally {
      setSubmitting(false);
    }
  };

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
          Pending Withdrawals 💸
        </h1>
        <p className="text-gray-400">Review and approve withdrawal requests</p>
      </div>

      {withdrawals.length === 0 ? (
        <div className="glass rounded-2xl p-12 text-center">
          <div className="text-6xl mb-4">✅</div>
          <h3 className="text-xl font-bold mb-2">All Clear!</h3>
          <p className="text-gray-400">No pending withdrawals to review</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>User</th>
                <th>Currency</th>
                <th>Amount</th>
                <th>Wallet Address</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {withdrawals.map((w) => (
                <tr key={w.id}>
                  <td className="font-mono text-sm">#{w.id}</td>
                  <td>
                    <div className="font-semibold">{w.user?.name}</div>
                    <div className="text-xs text-gray-500">{w.user?.email}</div>
                  </td>
                  <td className="font-semibold">{w.currency}</td>
                  <td className="font-bold text-yellow-400">{formatCrypto(w.amount)}</td>
                  <td className="font-mono text-xs">
                    {w.wallet_address.substring(0, 10)}...{w.wallet_address.substring(w.wallet_address.length - 6)}
                  </td>
                  <td className="text-sm">{formatDate(w.created_at)}</td>
                  <td>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleAction(w, 'approve')}
                        className="text-xs px-3 py-1 bg-green-500/20 border border-green-500/30 rounded hover:bg-green-500/30 text-green-300"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleAction(w, 'reject')}
                        className="text-xs px-3 py-1 bg-red-500/20 border border-red-500/30 rounded hover:bg-red-500/30 text-red-300"
                      >
                        Reject
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Action Modal */}
      {selectedWithdrawal && (
        <div className="modal-overlay" onClick={() => setSelectedWithdrawal(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="p-6">
              <div className="flex-between mb-6">
                <h2 className="text-2xl font-bold">
                  {action === 'approve' ? 'Approve' : 'Reject'} Withdrawal
                </h2>
                <button onClick={() => setSelectedWithdrawal(null)} className="text-2xl text-gray-400 hover:text-white">
                  ✕
                </button>
              </div>

              <div className="glass rounded-lg p-4 mb-6 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">User</span>
                  <span className="font-semibold">{selectedWithdrawal.user?.name}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Amount</span>
                  <span className="font-semibold text-yellow-400">
                    {formatCrypto(selectedWithdrawal.amount)} {selectedWithdrawal.currency}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Wallet Address</span>
                  <span className="font-mono text-xs">{selectedWithdrawal.wallet_address}</span>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {action === 'approve' ? (
                  <div className="space-y-2">
                    <label className="block text-sm font-medium">Transaction Hash</label>
                    <input
                      type="text"
                      value={txHash}
                      onChange={(e) => setTxHash(e.target.value)}
                      placeholder="Enter blockchain transaction hash"
                      className="input"
                      required
                    />
                    <p className="text-xs text-gray-500">
                      Enter the transaction hash after processing the withdrawal on the blockchain
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <label className="block text-sm font-medium">Rejection Reason</label>
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Enter reason for rejection..."
                      className="input"
                      rows="3"
                      required
                    ></textarea>
                  </div>
                )}

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedWithdrawal(null)}
                    className="btn-secondary flex-1"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className={`flex-1 justify-center ${action === 'approve' ? 'btn-success' : 'btn-danger'
                      }`}
                  >
                    {submitting ? (
                      <>
                        <div className="spinner w-5 h-5 border-2"></div>
                        Processing...
                      </>
                    ) : (
                      action === 'approve' ? 'Approve Withdrawal' : 'Reject Withdrawal'
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
