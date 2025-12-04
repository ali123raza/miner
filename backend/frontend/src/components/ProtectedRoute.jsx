import { useEffect } from 'react';
import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ children, requireAdmin = false }) {
    const token = localStorage.getItem('token');
    const userRole = localStorage.getItem('userRole');

    // No token - redirect to appropriate login
    if (!token) {
        return <Navigate to={requireAdmin ? '/admin/login' : '/login'} replace />;
    }

    // Admin route but user is not admin
    if (requireAdmin && userRole !== 'admin') {
        // Clear token and redirect to user login
        localStorage.removeItem('token');
        localStorage.removeItem('userRole');
        return <Navigate to="/login" replace />;
    }

    // User route but user is admin - redirect to admin dashboard
    if (!requireAdmin && userRole === 'admin') {
        return <Navigate to="/admin" replace />;
    }

    return children;
}
