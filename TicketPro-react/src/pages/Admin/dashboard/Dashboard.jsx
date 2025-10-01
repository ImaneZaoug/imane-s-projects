import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalProjects: 0,
    totalUsers: 0,
    totalTickets: 0,
    totalPrestataires: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const cancelToken = axios.CancelToken.source();

    const fetchStats = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const token = localStorage.getItem('token');
        
        if (!token) {
          throw new Error('Authentication token not found');
        }

        const response = await axios.get('http://localhost:8000/api/stats', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Accept': 'application/json',
            'Content-Type': 'application/json'
          },
          withCredentials: true,
          cancelToken: cancelToken.token,
          timeout: 10000
        });

        if (!response.data) {
          throw new Error('Invalid response data');
        }

        setStats({
          totalProjects: response.data.totalProjects || 0,
          totalUsers: response.data.totalUsers || 0,
          totalTickets: response.data.totalTickets || 0,
          totalPrestataires: response.data.totalPrestataires || 0,
        });

      } catch (error) {
        if (axios.isCancel(error)) {
          console.log('Request cancelled');
        } else {
          console.error('Dashboard error:', {
            message: error.message,
            response: error.response?.data,
            status: error.response?.status
          });

          if (error.response?.status === 401) {
            // Token expired or invalid
            localStorage.removeItem('token');
            setError('Session expired. Please login again.');
          } else {
            setError(error.response?.data?.message || 
                    error.message || 
                    "Failed to load dashboard data");
          }
        }
      } finally {
        setLoading(false);
      }
    };

    fetchStats();

    return () => {
      cancelToken.cancel();
    };
  }, []);

  const statCards = [
    { title: 'Projets', value: stats.totalProjects, color: 'blue' },
    { title: 'Utilisateurs', value: stats.totalUsers, color: 'green' },
    { title: 'Tickets', value: stats.totalTickets, color: 'yellow' },
    { title: 'Prestataires', value: stats.totalPrestataires, color: 'purple' },
  ];

  const colorClasses = {
    blue: { border: 'border-blue-500', text: 'text-blue-600' },
    green: { border: 'border-green-500', text: 'text-green-600' },
    yellow: { border: 'border-yellow-500', text: 'text-yellow-600' },
    purple: { border: 'border-purple-500', text: 'text-purple-600' }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">📊 Dashboard</h1>
      
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
          <span className="ml-3 text-gray-600">Loading dashboard...</span>
        </div>
      ) : error ? (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded">
          <div className="flex items-center">
            <svg className="h-5 w-5 text-red-500 mr-3" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            <div>
              <h3 className="text-sm font-medium text-red-800">Error loading dashboard</h3>
              <p className="text-sm text-red-700 mt-1">{error}</p>
              {error.includes('Session expired') && (
                <button 
                  onClick={() => window.location.href = '/login'}
                  className="mt-2 text-sm text-red-600 hover:text-red-500 underline"
                >
                  Go to login page
                </button>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards.map((item) => (
            <div
              key={item.title}
              className={`bg-white p-6 rounded-xl shadow-md border-l-4 ${colorClasses[item.color].border} hover:shadow-lg transition-shadow`}
            >
              <h2 className="text-lg font-semibold text-gray-700">{item.title}</h2>
              <p className={`text-4xl font-bold ${colorClasses[item.color].text} mt-2`}>
                {item.value.toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;