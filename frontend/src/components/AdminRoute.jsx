import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/useAuth';

export default function AdminRoute({ children }) {
  const { user } = useAuth();
  
  // Check if token exists in localStorage
  const token = localStorage.getItem('token');
  
  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }
  
  if (user.role !== 'admin') {
    return <Navigate to="/dashboard" replace />;
  }
  
  return children;
}
