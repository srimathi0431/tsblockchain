import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminUsers.css';

function AdminUsers() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    email: '',
    role: 'admin'
  });

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('adminLoggedIn');
    if (!token) {
      navigate('/admin/login');
      return;
    }

    loadUsers();
  }, [navigate]);

  const loadUsers = () => {
    const usersData = JSON.parse(localStorage.getItem('adminUsers') || '[]');
    
    // Add default admin if empty
    if (usersData.length === 0) {
      usersData.push({
        _id: '1',
        username: 'admin',
        email: 'admin@techneysoft.com',
        role: 'admin',
        createdAt: new Date().toISOString()
      });
      localStorage.setItem('adminUsers', JSON.stringify(usersData));
    }
    
    setUsers(usersData);
    setLoading(false);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleAddUser = (e) => {
    e.preventDefault();
    
    const usersData = JSON.parse(localStorage.getItem('adminUsers') || '[]');
    
    // Check if username exists
    if (usersData.find(u => u.username === formData.username)) {
      alert('Username already exists');
      return;
    }
    
    const newUser = {
      _id: Date.now().toString(),
      ...formData,
      createdAt: new Date().toISOString()
    };
    
    usersData.push(newUser);
    localStorage.setItem('adminUsers', JSON.stringify(usersData));
    
    setShowAddModal(false);
    setFormData({ username: '', password: '', email: '', role: 'admin' });
    loadUsers();
  };

  const handleDeleteUser = (userId) => {
    if (!confirm('Are you sure you want to delete this user?')) {
      return;
    }

    const usersData = JSON.parse(localStorage.getItem('adminUsers') || '[]');
    const filtered = usersData.filter(u => u._id !== userId);
    localStorage.setItem('adminUsers', JSON.stringify(filtered));
    loadUsers();
  };

  const handleLogout = () => {
    localStorage.removeItem('adminLoggedIn');
    navigate('/admin/login');
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="admin-container">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-sidebar-header">
          <div className="admin-sidebar-logo">TS</div>
          <h2>Techneysoft</h2>
          <p>Admin Panel</p>
        </div>

        <nav className="admin-nav">
          <button
            className="admin-nav-item"
            onClick={() => navigate('/admin/dashboard')}
          >
            <span className="admin-nav-icon">📊</span>
            Dashboard
          </button>
          <button
            className="admin-nav-item"
            onClick={() => navigate('/admin/dashboard')}
          >
            <span className="admin-nav-icon">✉️</span>
            Contact Forms
          </button>
          <button
            className="admin-nav-item"
            onClick={() => navigate('/admin/dashboard')}
          >
            <span className="admin-nav-icon">👥</span>
            Visitors
          </button>
          <button className="admin-nav-item active">
            <span className="admin-nav-icon">👤</span>
            Users
          </button>
        </nav>

        <button className="admin-logout-btn" onClick={handleLogout}>
          <span className="admin-nav-icon">🚪</span>
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        <header className="admin-header">
          <h1>User Management</h1>
          <button className="admin-add-btn" onClick={() => setShowAddModal(true)}>
            + Add New User
          </button>
        </header>

        <div className="admin-content">
          <div className="admin-table-container">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Username</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Created</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user._id}>
                    <td>{user.username}</td>
                    <td>{user.email}</td>
                    <td>
                      <span className="admin-role-badge">{user.role}</span>
                    </td>
                    <td>{formatDate(user.createdAt)}</td>
                    <td>
                      <button
                        className="admin-delete-btn"
                        onClick={() => handleDeleteUser(user._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
                {users.length === 0 && !loading && (
                  <tr>
                    <td colSpan="5" style={{ textAlign: 'center' }}>
                      No users found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Add User Modal */}
      {showAddModal && (
        <div className="admin-modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h2>Add New User</h2>
              <button className="admin-modal-close" onClick={() => setShowAddModal(false)}>
                ×
              </button>
            </div>

            <form onSubmit={handleAddUser} className="admin-modal-form">
              <div className="admin-form-group">
                <label htmlFor="username">Username</label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  required
                  placeholder="Enter username"
                />
              </div>

              <div className="admin-form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Enter email"
                />
              </div>

              <div className="admin-form-group">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  placeholder="Enter password"
                />
              </div>

              <div className="admin-form-group">
                <label htmlFor="role">Role</label>
                <select
                  id="role"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                >
                  <option value="admin">Admin</option>
                  <option value="moderator">Moderator</option>
                </select>
              </div>

              <div className="admin-modal-actions">
                <button type="button" className="admin-cancel-btn" onClick={() => setShowAddModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="admin-submit-btn">
                  Add User
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminUsers;
