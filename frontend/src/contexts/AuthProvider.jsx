import { useState, useEffect } from 'react';
import axios from 'axios';
import { AuthContext } from './AuthContext';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const username = localStorage.getItem('username');
    const email = localStorage.getItem('email');
    const role = localStorage.getItem('role');
    const id = localStorage.getItem('id');

    if (token && username && email && role) {
      setUser({ token, id, username, email, role });
    }
    setLoading(false);
  }, []);

  const login = async ({ email, password }) => {
    const res = await axios.post('http://localhost:5000/api/auth/login', { email, password });
    const { token, id, username, email: userEmail, role } = res.data;

    localStorage.setItem('token', token);
    localStorage.setItem('id', id);
    localStorage.setItem('username', username);
    localStorage.setItem('email', userEmail);
    localStorage.setItem('role', role);

    setUser({ token, id, username, email: userEmail, role });
  };

  const logout = () => {
    localStorage.clear();
    setUser(null);
  };

  const register = async ({ username, email, password }) => {
    try {
      await axios.post('http://localhost:5000/api/auth/register', { username, email, password });
    } catch (err) {
      throw new Error(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
