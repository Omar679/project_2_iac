import { useState } from 'react';
import { useUsers } from './hooks/useUsers';
import './App.css';

function App() {
  const {
    users,
    loading,
    error,
    fetchUsers,
    createUser: handleCreateUser,
    updateUser: handleUpdateUser,
    deleteUser: handleDeleteUser,
  } = useUsers();

  // Form state
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    email: '',
    age: '',
  });

  const [editMode, setEditMode] = useState(false);
  const [showForm, setShowForm] = useState(false);

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editMode && formData.id) {
        await handleUpdateUser(formData.id, {
          name: formData.name,
          email: formData.email,
          age: parseInt(formData.age) || undefined
        });
      } else {
        await handleCreateUser({
          name: formData.name,
          email: formData.email,
          age: parseInt(formData.age) || undefined
        });
      }
      resetForm();
      setShowForm(false);
    } catch (err) {
      // Error handled by hook
    }
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      id: '',
      name: '',
      email: '',
      age: '',
    });
    setEditMode(false);
  };

  // Handle edit user
  const handleEditUser = (user) => {
    setFormData({
      id: user.id,
      name: user.name,
      email: user.email,
      age: user.age || ''
    });
    setEditMode(true);
    setShowForm(true);
  };

  // Handle delete user
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await handleDeleteUser(id);
      } catch (err) {
        // Error handled by hook
      }
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>User Management System</h1>
        {error && <div className="error-message">{error}</div>}
      </header>

      <main className="app-main">
        {/* Add User Button */}
        <div className="button-group">
          <button
            className="btn btn-primary"
            onClick={() => {
              resetForm();
              setShowForm(true);
            }}
          >
            Add New User
          </button>
          <button
            className="btn btn-secondary"
            onClick={fetchUsers}
            disabled={loading}
          >
            {loading ? 'Refreshing...' : 'Refresh Users'}
          </button>
        </div>

        {/* User Form */}
        {showForm && (
          <div className="form-container">
            <h2>{editMode ? 'Edit User' : 'Add New User'}</h2>
            <form onSubmit={handleSubmit} className="user-form">
              <div className="form-group">
                <label htmlFor="name">Name:</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email:</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="age">Age:</label>
                <input
                  type="number"
                  id="age"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  min="0"
                />
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => {
                    resetForm();
                    setShowForm(false);
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={loading}
                >
                  {editMode ? 'Update User' : 'Create User'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Users List */}
        <div className="users-section">
          <h2>Users List ({users.length})</h2>

          {loading && !users.length && <div className="loading">Loading users...</div>}

          {error && !loading && <div className="error-message">Failed to load users</div>}

          {users.length > 0 && !loading && (
            <table className="users-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Age</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map(user => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.age || 'N/A'}</td>
                    <td className="actions-cell">
                      <button
                        className="btn btn-sm btn-outline"
                        onClick={() => handleEditUser(user)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(user.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {users.length === 0 && !loading && (
            <div className="empty-state">
              No users found. Click "Add New User" to get started.
            </div>
          )}
        </div>
      </main>

      <footer className="app-footer">
        <p>Full Stack CRUD Application with React, Node.js/Express, and PostgreSQL</p>
      </footer>
    </div>
  );
}

export default App;