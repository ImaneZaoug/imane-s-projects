import React, { useEffect, useState } from 'react';
import axios from 'axios';
import NavUser from './NavUser';

const UserProfile = () => {
  const [userData, setUserData] = useState({ 
    name: '', 
    email: '',
    role: '',
    createdAt: ''
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const token = localStorage.getItem('token');
  const storedUser = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    if (!token || !storedUser?.id) return;

    const fetchUserProfile = async () => {
      try {
        const response = await axios.get(`http://localhost:8000/api/users/${storedUser.id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: 'application/json'
          }
        });

        const user = response.data;
        setUserData({
          name: user.name,
          email: user.email,
          role: user.role,
          createdAt: new Date(user.created_at).toLocaleDateString('fr-FR')
        });
      } catch (err) {
        console.error(err);
        setError("Impossible de charger les données du profil");
      } finally {
        setLoading(false);
      }
    };

    fetchUserProfile();
  }, [token, storedUser]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <NavUser />
        <div className="flex justify-center items-center h-96">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <NavUser />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-900">Mon Profil</h1>
          <p className="mt-2 text-lg text-gray-600">Informations personnelles</p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border-l-4 border-red-400 p-4 mb-8 rounded">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-red-700">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Profile Card */}
        <div className="bg-white shadow rounded-lg overflow-hidden">
          <div className="px-6 py-8 sm:p-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Personal Info */}
              <div>
                <h2 className="text-xl font-semibold text-gray-800 mb-6 pb-2 border-b border-gray-200">
                  Informations Personnelles
                </h2>
                
                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-medium text-gray-500">Nom complet</p>
                    <p className="mt-1 text-lg font-medium text-gray-900">{userData.name}</p>
                  </div>
                  
                  <div>
                    <p className="text-sm font-medium text-gray-500">Adresse email</p>
                    <p className="mt-1 text-lg font-medium text-gray-900">{userData.email}</p>
                  </div>
                </div>
              </div>

              {/* Account Info */}
              <div>
                <h2 className="text-xl font-semibold text-gray-800 mb-6 pb-2 border-b border-gray-200">
                  Informations du Compte
                </h2>
                
                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-medium text-gray-500">Rôle</p>
                    <p className="mt-1 text-lg font-medium text-gray-900 capitalize">
                      {userData.role === 'developpeur' ? 'Développeur' : 'Client'}
                    </p>
                  </div>
                  
                  <div>
                    <p className="text-sm font-medium text-gray-500">Membre depuis</p>
                    <p className="mt-1 text-lg font-medium text-gray-900">{userData.createdAt}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-gray-50 px-6 py-4 sm:px-10">
            <p className="text-sm text-gray-500 text-center">
              Pour modifier vos informations, veuillez contacter l'administrateur.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;