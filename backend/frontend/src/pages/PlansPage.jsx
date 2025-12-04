import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import UserLayout from '../components/UserLayout';
import api from '../lib/api';
import { formatCurrency, calculateROI } from '../lib/utils';

export default function PlansPage() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [amount, setAmount] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/investment-plans')
      .then(({ data }) => {
        setPlans(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!amount || parseFloat(amount) <= 0) {
      alert('Please enter a valid amount');
      return;
    }

    setSubmitting(true);
    try {
      await api.post('/investments', {
        investment_plan_id: selectedPlan.id,
        amount: parseFloat(amount)
      });
      alert('Successfully subscribed to plan!');
      setSelectedPlan(null);
      setAmount('');
      navigate('/investments');
    } catch (err) {
      alert(err?.response?.data?.message || 'Failed to subscribe');
    } finally {
      setSubmitting(false);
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
          Investment Plans 💎
        </h1>
        <p className="text-gray-400">Choose a plan that suits your investment goals</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <div key={plan.id} className="card group cursor-pointer" onClick={() => setSelectedPlan(plan)}>
            {/* Plan Header */}
            <div className="text-center mb-6">
              <div className="text-5xl mb-3">
                {plan.currency === 'BTC' ? '₿' : plan.currency === 'ETH' ? 'Ξ' : '₮'}
              </div>
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <p className="text-gray-400 text-sm">{plan.currency} Mining Plan</p>
            </div>

            {/* ROI Badge */}
            <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-lg p-4 mb-6 text-center">
              <div className="text-3xl font-bold text-green-400">{plan.daily_roi}%</div>
              <div className="text-sm text-gray-400">Daily ROI</div>
            </div>

            {/* Plan Details */}
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Duration</span>
                <span className="font-semibold">{plan.duration_days} Days</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Min Investment</span>
                <span className="font-semibold">${formatCurrency(plan.min_investment)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Max Investment</span>
                <span className="font-semibold">${formatCurrency(plan.max_investment)}</span>
              </div>
              {plan.hash_rate && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Hash Rate</span>
                  <span className="font-semibold">{plan.hash_rate}</span>
                </div>
              )}
            </div>

            {/* Subscribe Button */}
            <button
              className="btn-primary w-full justify-center group-hover:scale-105 transition-transform"
              onClick={() => setSelectedPlan(plan)}
            >
              Select Plan →
            </button>
          </div>
        ))}
      </div>

      {/* Subscription Modal */}
      {selectedPlan && (
        <div className="modal-overlay" onClick={() => setSelectedPlan(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="p-6">
              <div className="flex-between mb-6">
                <h2 className="text-2xl font-bold">Subscribe to {selectedPlan.name}</h2>
                <button onClick={() => setSelectedPlan(null)} className="text-2xl text-gray-400 hover:text-white">
                  ✕
                </button>
              </div>

              <form onSubmit={handleSubscribe} className="space-y-6">
                <div className="glass rounded-lg p-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Daily ROI</span>
                    <span className="text-green-400 font-semibold">{selectedPlan.daily_roi}%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Duration</span>
                    <span className="font-semibold">{selectedPlan.duration_days} Days</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Min - Max</span>
                    <span className="font-semibold">
                      ${formatCurrency(selectedPlan.min_investment)} - ${formatCurrency(selectedPlan.max_investment)}
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium">Investment Amount</label>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder={`Min: $${formatCurrency(selectedPlan.min_investment)}`}
                    min={selectedPlan.min_investment}
                    max={selectedPlan.max_investment}
                    step="0.01"
                    className="input"
                    required
                  />
                </div>

                {amount && parseFloat(amount) > 0 && (
                  <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-lg p-4">
                    <div className="text-sm text-gray-400 mb-1">Estimated Total Return</div>
                    <div className="text-2xl font-bold text-green-400">
                      ${calculateROI(amount, selectedPlan.daily_roi, selectedPlan.duration_days)}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      Over {selectedPlan.duration_days} days
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary w-full justify-center"
                >
                  {submitting ? (
                    <>
                      <div className="spinner w-5 h-5 border-2"></div>
                      Processing...
                    </>
                  ) : (
                    'Confirm Subscription'
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </UserLayout>
  );
}
