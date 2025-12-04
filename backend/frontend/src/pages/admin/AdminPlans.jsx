import { useEffect, useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import api from '../../lib/api';
import { formatCurrency, formatDate } from '../../lib/utils';

export default function AdminPlans() {
    const [plans, setPlans] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingPlan, setEditingPlan] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        currency: 'BTC',
        daily_roi: '',
        duration_days: '',
        min_investment: '',
        max_investment: '',
        hash_rate: ''
    });

    useEffect(() => {
        loadPlans();
    }, []);

    const loadPlans = () => {
        api.get('/investment-plans')
            .then(({ data }) => {
                setPlans(data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    };

    const handleEdit = (plan) => {
        setEditingPlan(plan);
        setFormData({
            name: plan.name,
            description: plan.description || '',
            currency: plan.currency,
            daily_roi: plan.daily_roi,
            duration_days: plan.duration_days,
            min_investment: plan.min_investment,
            max_investment: plan.max_investment,
            hash_rate: plan.hash_rate || ''
        });
        setShowModal(true);
    };

    const handleCreate = () => {
        setEditingPlan(null);
        setFormData({
            name: '',
            description: '',
            currency: 'BTC',
            daily_roi: '',
            duration_days: '',
            min_investment: '',
            max_investment: '',
            hash_rate: ''
        });
        setShowModal(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingPlan) {
                await api.put(`/admin/investment-plans/${editingPlan.id}`, formData);
                alert('Plan updated successfully!');
            } else {
                await api.post('/admin/investment-plans', formData);
                alert('Plan created successfully!');
            }
            setShowModal(false);
            loadPlans();
        } catch (err) {
            alert(err?.response?.data?.message || 'Operation failed');
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Are you sure you want to delete this plan?')) return;

        try {
            await api.delete(`/admin/investment-plans/${id}`);
            alert('Plan deleted successfully!');
            loadPlans();
        } catch (err) {
            alert(err?.response?.data?.message || 'Delete failed');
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
            <div className="mb-8 flex-between">
                <div>
                    <h1 className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                        Investment Plans 💎
                    </h1>
                    <p className="text-gray-400">Create and manage investment plans</p>
                </div>
                <button onClick={handleCreate} className="btn-primary">
                    ✚ Create Plan
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {plans.map((plan) => (
                    <div key={plan.id} className="card">
                        <div className="flex-between mb-4">
                            <div>
                                <h3 className="text-xl font-bold">{plan.name}</h3>
                                <p className="text-sm text-gray-400">{plan.currency}</p>
                            </div>
                            <div className="text-3xl">
                                {plan.currency === 'BTC' ? '₿' : plan.currency === 'ETH' ? 'Ξ' : '₮'}
                            </div>
                        </div>

                        <div className="space-y-2 mb-4">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-400">Daily ROI</span>
                                <span className="font-semibold text-green-400">{plan.daily_roi}%</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-400">Duration</span>
                                <span className="font-semibold">{plan.duration_days} Days</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-400">Min - Max</span>
                                <span className="font-semibold">
                                    ${formatCurrency(plan.min_investment)} - ${formatCurrency(plan.max_investment)}
                                </span>
                            </div>
                            {plan.hash_rate && (
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-400">Hash Rate</span>
                                    <span className="font-semibold">{plan.hash_rate}</span>
                                </div>
                            )}
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-400">Created</span>
                                <span className="font-semibold text-xs">{formatDate(plan.created_at)}</span>
                            </div>
                        </div>

                        <div className="flex gap-2">
                            <button onClick={() => handleEdit(plan)} className="btn-secondary flex-1">
                                Edit
                            </button>
                            <button onClick={() => handleDelete(plan.id)} className="btn-danger flex-1">
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Create/Edit Modal */}
            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal-content max-w-2xl" onClick={(e) => e.stopPropagation()}>
                        <div className="p-6">
                            <div className="flex-between mb-6">
                                <h2 className="text-2xl font-bold">
                                    {editingPlan ? 'Edit Plan' : 'Create New Plan'}
                                </h2>
                                <button onClick={() => setShowModal(false)} className="text-2xl text-gray-400 hover:text-white">
                                    ✕
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="block text-sm font-medium">Plan Name</label>
                                        <input
                                            type="text"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="input"
                                            required
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="block text-sm font-medium">Currency</label>
                                        <select
                                            value={formData.currency}
                                            onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                                            className="input"
                                            required
                                        >
                                            <option value="BTC">Bitcoin (BTC)</option>
                                            <option value="ETH">Ethereum (ETH)</option>
                                            <option value="USDT">Tether (USDT)</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="block text-sm font-medium">Description</label>
                                    <textarea
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                        className="input"
                                        rows="2"
                                    ></textarea>
                                </div>

                                <div className="grid grid-cols-3 gap-4">
                                    <div className="space-y-2">
                                        <label className="block text-sm font-medium">Daily ROI (%)</label>
                                        <input
                                            type="number"
                                            step="0.01"
                                            value={formData.daily_roi}
                                            onChange={(e) => setFormData({ ...formData, daily_roi: e.target.value })}
                                            className="input"
                                            required
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="block text-sm font-medium">Duration (Days)</label>
                                        <input
                                            type="number"
                                            value={formData.duration_days}
                                            onChange={(e) => setFormData({ ...formData, duration_days: e.target.value })}
                                            className="input"
                                            required
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="block text-sm font-medium">Hash Rate</label>
                                        <input
                                            type="text"
                                            value={formData.hash_rate}
                                            onChange={(e) => setFormData({ ...formData, hash_rate: e.target.value })}
                                            placeholder="e.g., 100 TH/s"
                                            className="input"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="block text-sm font-medium">Min Investment</label>
                                        <input
                                            type="number"
                                            step="0.01"
                                            value={formData.min_investment}
                                            onChange={(e) => setFormData({ ...formData, min_investment: e.target.value })}
                                            className="input"
                                            required
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="block text-sm font-medium">Max Investment</label>
                                        <input
                                            type="number"
                                            step="0.01"
                                            value={formData.max_investment}
                                            onChange={(e) => setFormData({ ...formData, max_investment: e.target.value })}
                                            className="input"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="flex gap-3 pt-4">
                                    <button type="button" onClick={() => setShowModal(false)} className="btn-secondary flex-1">
                                        Cancel
                                    </button>
                                    <button type="submit" className="btn-primary flex-1">
                                        {editingPlan ? 'Update Plan' : 'Create Plan'}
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
