import { useState, useEffect } from 'react';
import { getUsers, createUser, updateUser, deleteUser } from '../api/endpoints/users';

export const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch all users
  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getUsers();
      setUsers(data);
    } catch (err) {
      setError('Failed to fetch users');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Create a new user
  const handleCreateUser = async (userData) => {
    setLoading(true);
    setError(null);
    try {
      const newUser = await createUser(userData);
      setUsers(prev => [...prev, newUser]);
      return newUser;
    } catch (err) {
      setError('Failed to create user');
      console.error(err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Update an existing user
  const handleUpdateUser = async (id, userData) => {
    setLoading(true);
    setError(null);
    try {
      const updatedUser = await updateUser(id, userData);
      setUsers(prev => prev.map(user => user.id === id ? updatedUser : user));
      return updatedUser;
    } catch (err) {
      setError('Failed to update user');
      console.error(err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Delete a user
  const handleDeleteUser = async (id) => {
    setLoading(true);
    setError(null);
    try {
      await deleteUser(id);
      setUsers(prev => prev.filter(user => user.id !== id));
    } catch (err) {
      setError('Failed to delete user');
      console.error(err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Load users on mount
  useEffect(() => {
    fetchUsers();
  }, []);

  return {
    users,
    loading,
    error,
    fetchUsers,
    createUser: handleCreateUser,
    updateUser: handleUpdateUser,
    deleteUser: handleDeleteUser,
  };
};