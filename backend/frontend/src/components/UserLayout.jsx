import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useState } from 'react';

export default function UserLayout({ children }) {
    const navigate = useNavigate();
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('userRole');
        navigate('/login');
    };

    const isActive = (path) => {
        return location.pathname === path;
    };

    const navLinks = [
        { path: '/', label: 'Dashboard', icon: '📊' },
        { path: '/plans', label: 'Plans', icon: '💎' },
        { path: '/investments', label: 'Investments', icon: '💰' },
        { path: '/wallets', label: 'Wallets', icon: '👛' },
        { path: '/withdrawals', label: 'Withdrawals', icon: '💸' },
        { path: '/referrals', label: 'Referrals', icon: '👥' },
        { path: '/transactions', label: 'Transactions', icon: '📝' }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900">
            {/* Header */}
            <header className="glass-elevated sticky top-0 z-40">
                <div className="container-main">
                    <div className="flex items-center justify-between h-16">
                        {/* Logo */}
                        <div className="flex items-center gap-3">
                            <div className="text-2xl">⛏️</div>
                            <h1 className="text-xl font-bold gradient-text hidden md:block">CryptoMiner</h1>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="md:hidden btn-secondary p-2"
                        >
                            {isMobileMenuOpen ? '✕' : '☰'}
                        </button>

                        {/* Desktop Navigation */}
                        <nav className="hidden md:flex items-center gap-2">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className={`px-4 py-2 rounded-lg transition-all ${isActive(link.path)
                                        ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
                                        : 'text-gray-300 hover:bg-white/10'
                                        }`}
                                >
                                    <span className="mr-2">{link.icon}</span>
                                    {link.label}
                                </Link>
                            ))}
                        </nav>

                        {/* User Actions */}
                        <div className="hidden md:flex items-center gap-3">
                            <button onClick={handleLogout} className="btn-secondary">
                                Logout
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="md:hidden border-t border-white/10">
                        <nav className="container-main py-4 space-y-2">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={`block px-4 py-3 rounded-lg transition-all ${isActive(link.path)
                                        ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
                                        : 'text-gray-300 hover:bg-white/10'
                                        }`}
                                >
                                    <span className="mr-2">{link.icon}</span>
                                    {link.label}
                                </Link>
                            ))}
                            <button
                                onClick={handleLogout}
                                className="w-full btn-secondary justify-center mt-4"
                            >
                                Logout
                            </button>
                        </nav>
                    </div>
                )}
            </header>

            {/* Main Content */}
            <main className="container-main py-8 animate-fade-in">
                {children}
            </main>

            {/* Footer */}
            <footer className="glass mt-12 py-6">
                <div className="container-main text-center text-sm text-gray-400">
                    <p>© 2024 CryptoMiner. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}
