import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../lib/api';

export default function AdminLoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const { data } = await api.post('/login', { email, password });

            // Check if user is admin
            if (data.user?.role !== 'admin') {
                setError('Access denied. Admin privileges required.');
                setLoading(false);
                return;
            }

            localStorage.setItem('token', data.token);
            localStorage.setItem('userRole', 'admin');
            navigate('/admin');
        } catch (err) {
            setError(err?.response?.data?.message || 'Login failed. Please check your credentials.');
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-red-900 to-orange-900 p-4">
            {/* Background Effects */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-500/20 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>

            <div className="relative w-full max-w-md">
                {/* Logo */}
                <div className="text-center mb-8 animate-fade-in">
                    <div className="text-6xl mb-4">🛡️</div>
                    <h1 className="text-4xl font-bold gradient-text mb-2">Admin Panel</h1>
                    <p className="text-gray-400">Secure administrative access</p>
                </div>

                {/* Login Form */}
                <form onSubmit={handleSubmit} className="glass-elevated rounded-2xl p-8 space-y-6 animate-fade-in">
                    {/* Security Notice */}
                    <div className="bg-orange-500/20 border border-orange-500/50 rounded-lg p-4 text-sm text-orange-200">
                        <div className="flex items-center gap-2 mb-1">
                            <span>⚠️</span>
                            <strong>Restricted Access</strong>
                        </div>
                        <p className="text-xs text-orange-300">This area is for authorized administrators only. All access attempts are logged.</p>
                    </div>

                    {error && (
                        <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-4 text-red-200 text-sm">
                            {error}
                        </div>
                    )}

                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-300">Admin Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="admin@cryptominer.com"
                            className="input"
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-300">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter admin password"
                            className="input"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary w-full justify-center py-3 text-base font-semibold"
                        style={{ background: 'linear-gradient(135deg, #dc2626 0%, #ea580c 100%)' }}
                    >
                        {loading ? (
                            <>
                                <div className="spinner w-5 h-5 border-2"></div>
                                Authenticating...
                            </>
                        ) : (
                            <>
                                🔐 Admin Login
                            </>
                        )}
                    </button>

                    <div className="text-center pt-4 border-t border-white/10">
                        <p className="text-xs text-gray-500">
                            Not an admin?{' '}
                            <Link to="/login" className="text-indigo-400 hover:text-indigo-300">
                                User Login
                            </Link>
                        </p>
                    </div>
                </form>

                {/* Security Features */}
                <div className="mt-8 grid grid-cols-3 gap-4 text-center">
                    <div className="glass rounded-lg p-4">
                        <div className="text-2xl mb-1">🔐</div>
                        <p className="text-xs text-gray-400">Encrypted</p>
                    </div>
                    <div className="glass rounded-lg p-4">
                        <div className="text-2xl mb-1">📊</div>
                        <p className="text-xs text-gray-400">Monitored</p>
                    </div>
                    <div className="glass rounded-lg p-4">
                        <div className="text-2xl mb-1">🛡️</div>
                        <p className="text-xs text-gray-400">Protected</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
