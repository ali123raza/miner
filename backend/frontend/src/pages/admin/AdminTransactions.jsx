import { useEffect, useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import api from '../../lib/api';
import { formatCurrency, formatDate, getTransactionTypeColor } from '../../lib/utils';

export default function AdminTransactions() {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        api.get('/admin/transactions')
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
                    All Transactions 📝
                </h1>
                <p className="text-gray-400">Monitor all platform transactions</p>
            </div>

            {/* Filters */}
            <div className="glass rounded-lg p-4 mb-6">
                <div className="flex flex-wrap gap-2">
                    <button
                        onClick={() => setFilter('all')}
                        className={`btn-sm ${filter === 'all' ? 'btn-primary' : 'btn-secondary'}`}
                    >
                        All Transactions
                    </button>
                    <button
                        onClick={() => setFilter('deposit')}
                        className={`btn-sm ${filter === 'deposit' ? 'btn-primary' : 'btn-secondary'}`}
                    >
                        Deposits
                    </button>
                    <button
                        onClick={() => setFilter('withdrawal')}
                        className={`btn-sm ${filter === 'withdrawal' ? 'btn-primary' : 'btn-secondary'}`}
                    >
                        Withdrawals
                    </button>
                    <button
                        onClick={() => setFilter('investment')}
                        className={`btn-sm ${filter === 'investment' ? 'btn-primary' : 'btn-secondary'}`}
                    >
                        Investments
                    </button>
                    <button
                        onClick={() => setFilter('earning')}
                        className={`btn-sm ${filter === 'earning' ? 'btn-primary' : 'btn-secondary'}`}
                    >
                        Earnings
                    </button>
                </div>
            </div>

            {/* Transactions Table */}
            <div className="table-container">
                <table className="table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>User</th>
                            <th>Type</th>
                            <th>Currency</th>
                            <th>Amount</th>
                            <th>Status</th>
                            <th>Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredTransactions.length === 0 ? (
                            <tr>
                                <td colSpan="7" className="text-center text-gray-400 py-8">
                                    No transactions found
                                </td>
                            </tr>
                        ) : (
                            filteredTransactions.map((tx) => (
                                <tr key={tx.id}>
                                    <td className="font-mono text-sm">#{tx.id}</td>
                                    <td>
                                        <div className="font-semibold">{tx.user?.name || 'N/A'}</div>
                                        <div className="text-xs text-gray-500">{tx.user?.email || 'N/A'}</div>
                                    </td>
                                    <td>
                                        <span className={`badge badge-${getTransactionTypeColor(tx.type)}`}>
                                            {tx.type}
                                        </span>
                                    </td>
                                    <td className="font-semibold">{tx.currency}</td>
                                    <td className={`font-bold ${tx.type === 'deposit' || tx.type === 'earning' ? 'text-green-400' : 'text-red-400'
                                        }`}>
                                        {tx.type === 'deposit' || tx.type === 'earning' ? '+' : '-'}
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
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Stats Footer */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="glass rounded-lg p-4 text-center">
                    <div className="text-sm text-gray-400 mb-1">Total Transactions</div>
                    <div className="text-2xl font-bold">{transactions.length}</div>
                </div>
                <div className="glass rounded-lg p-4 text-center">
                    <div className="text-sm text-gray-400 mb-1">Deposits</div>
                    <div className="text-2xl font-bold text-green-400">
                        {transactions.filter(t => t.type === 'deposit').length}
                    </div>
                </div>
                <div className="glass rounded-lg p-4 text-center">
                    <div className="text-sm text-gray-400 mb-1">Withdrawals</div>
                    <div className="text-2xl font-bold text-yellow-400">
                        {transactions.filter(t => t.type === 'withdrawal').length}
                    </div>
                </div>
                <div className="glass rounded-lg p-4 text-center">
                    <div className="text-sm text-gray-400 mb-1">Investments</div>
                    <div className="text-2xl font-bold text-purple-400">
                        {transactions.filter(t => t.type === 'investment').length}
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
