import { useEffect, useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import api from '../../lib/api';
import { formatCurrency, formatDate } from '../../lib/utils';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = () => {
    api.get('/admin/users')
      .then(({ data }) => {
        setUsers(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  const handleStatusUpdate = async (userId, newStatus) => {
    try {
      await api.put(`/admin/users/${userId}/status`, { status: newStatus });
      alert(`User ${newStatus === 'active' ? 'activated' : 'suspended'} successfully!`);
      loadUsers();
    } catch (err) {
      alert(err?.response?.data?.message || 'Status update failed');
    }
  };

  const filteredUsers = search
    ? users.filter(u =>
      u.name?.toLowerCase().includes(search.toLowerCase()) ||
      u.email?.toLowerCase().includes(search.toLowerCase())
    )
    : users;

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
          User Management 👥
        </h1>
        <p className="text-gray-400">Manage platform users and their accounts</p>
      </div>

      {/* Search Bar */}
      <div className="glass rounded-lg p-4 mb-6">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="🔍 Search users by name or email..."
          className="input"
        />
      </div>

      {/* Users Table */}
      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Joined</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center text-gray-400 py-8">
                  No users found
                </td>
              </tr>
            ) : (
              filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td className="font-mono text-sm">#{user.id}</td>
                  <td className="font-semibold">{user.name}</td>
                  <td className="text-sm text-gray-400">{user.email}</td>
                  <td>
                    <span className={`badge ${user.role === 'admin' ? 'badge-error' : 'badge-primary'
                      }`}>
                      {user.role}
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${user.status === 'active' ? 'badge-success' : 'badge-error'
                      }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="text-sm">{formatDate(user.created_at)}</td>
                  <td>
                    <div className="flex gap-2">
                      {user.status === 'active' ? (
                        <button
                          onClick={() => handleStatusUpdate(user.id, 'suspended')}
                          className="text-xs px-3 py-1 bg-red-500/20 border border-red-500/30 rounded hover:bg-red-500/30 text-red-300"
                        >
                          Suspend
                        </button>
                      ) : (
                        <button
                          onClick={() => handleStatusUpdate(user.id, 'active')}
                          className="text-xs px-3 py-1 bg-green-500/20 border border-green-500/30 rounded hover:bg-green-500/30 text-green-300"
                        >
                          Activate
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Quick Stats */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass rounded-lg p-4 text-center">
          <div className="text-sm text-gray-400 mb-1">Total Users</div>
          <div className="text-2xl font-bold">{users.length}</div>
        </div>
        <div className="glass rounded-lg p-4 text-center">
          <div className="text-sm text-gray-400 mb-1">Active Users</div>
          <div className="text-2xl font-bold text-green-400">
            {users.filter(u => u.status === 'active').length}
          </div>
        </div>
        <div className="glass rounded-lg p-4 text-center">
          <div className="text-sm text-gray-400 mb-1">Suspended</div>
          <div className="text-2xl font-bold text-red-400">
            {users.filter(u => u.status === 'suspended').length}
          </div>
        </div>
        <div className="glass rounded-lg p-4 text-center">
          <div className="text-sm text-gray-400 mb-1">Admins</div>
          <div className="text-2xl font-bold text-orange-400">
            {users.filter(u => u.role === 'admin').length}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
