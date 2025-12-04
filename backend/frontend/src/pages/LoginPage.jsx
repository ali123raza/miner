import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../lib/api';

export default function LoginPage() {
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
      localStorage.setItem('token', data.token);
      localStorage.setItem('userRole', data.user?.role || 'user');

      // Redirect based on role
      if (data.user?.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/');
      }
    } catch (err) {
      setError(err?.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900 p-4">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="text-6xl mb-4">⛏️</div>
          <h1 className="text-4xl font-bold gradient-text mb-2">CryptoMiner</h1>
          <p className="text-gray-400">Login to your account</p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="glass-elevated rounded-2xl p-8 space-y-6 animate-fade-in">
          {error && (
            <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-4 text-red-200 text-sm">
              {error}
            </div>
          )}

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-300">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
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
              placeholder="Enter your password"
              className="input"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full justify-center py-3 text-base font-semibold"
          >
            {loading ? (
              <>
                <div className="spinner w-5 h-5 border-2"></div>
                Signing in...
              </>
            ) : (
              <>
                🔐 Sign In
              </>
            )}
          </button>

          <div className="text-center space-y-3 pt-4 border-t border-white/10">
            <p className="text-sm text-gray-400">
              Don't have an account?{' '}
              <Link to="/register" className="text-indigo-400 hover:text-indigo-300 font-semibold">
                Create Account
              </Link>
            </p>
            <p className="text-xs text-gray-500">
              Admin?{' '}
              <Link to="/admin/login" className="text-orange-400 hover:text-orange-300">
                Admin Login
              </Link>
            </p>
          </div>
        </form>

        {/* Features */}
        <div className="mt-8 grid grid-cols-3 gap-4 text-center">
          <div className="glass rounded-lg p-4">
            <div className="text-2xl mb-1">🚀</div>
            <p className="text-xs text-gray-400">Fast Returns</p>
          </div>
          <div className="glass rounded-lg p-4">
            <div className="text-2xl mb-1">🔒</div>
            <p className="text-xs text-gray-400">Secure</p>
          </div>
          <div className="glass rounded-lg p-4">
            <div className="text-2xl mb-1">💎</div>
            <p className="text-xs text-gray-400">Premium</p>
          </div>
        </div>
      </div>
    </div>
  );
}
