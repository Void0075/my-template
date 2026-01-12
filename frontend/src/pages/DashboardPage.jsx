import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/useAuth';
import axios from 'axios';

export default function DashboardPage() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await axios.get('http://localhost:5000/api/dashboard', {
          headers: {
            Authorization: `Bearer ${user.token}`
          }
        });
        setData(res.data);
        setError('');
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load dashboard');
      } finally {
        setLoading(false);
      }
    };
    if (user) {
      fetchData();
    }
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-gray-50 dark:bg-gray-900 transition-colors">
        <div className="text-center">
          <p className="text-xl font-medium text-gray-900 dark:text-gray-100">Loading...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-gray-50 dark:bg-gray-900 transition-colors">
        <div className="max-w-md w-full p-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <p className="text-red-600 dark:text-red-400 font-medium">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] py-12 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900 transition-colors">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-8 transition-colors">
          <h1 className="text-4xl font-bold mb-4 text-gray-900 dark:text-gray-100">Dashboard</h1>
          <span>Username: <span>{data?.username}</span></span>
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">{data?.message}</p>
          
          <div className="mt-8 p-6 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-600 transition-colors">
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Role</p>
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${
                  data?.role === 'admin' 
                    ? 'border-orange-400 dark:border-orange-500 bg-orange-50 dark:bg-orange-900/30 text-orange-800 dark:text-orange-200' 
                    : 'border-blue-400 dark:border-blue-500 bg-blue-50 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200'
                }`}>
                  {data?.role === 'admin' ? 'Admin' : 'User'}
                </span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Username</p>
                <p className="text-base font-semibold text-gray-900 dark:text-gray-100">{data?.username}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
