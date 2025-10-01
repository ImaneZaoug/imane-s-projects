import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import NavUser from './NavUser';

const UserHome = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const userId = localStorage.getItem('userId');
  const token = localStorage.getItem('token');
  const userRole = JSON.parse(localStorage.getItem('user'))?.role;

  useEffect(() => {
    if (!userId && !location.state?.user && !localStorage.getItem('user')) {
      navigate('/login');
      return;
    }

    const fetchUserData = async () => {
      try {
        const response = await axios.get(`http://localhost:8000/api/users/${userId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        const userData = response.data;
        setUser({
          id: userData.id,
          name: userData.name,
          email: userData.email
        });
      } catch (error) {
        console.error('Error loading user data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [location, navigate, userId, token]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <NavUser />
        <div className="flex-grow flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
        </div>
      </div>
    );
  }

  return (
    
      <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex flex-col">
        <NavUser />
        
        <div className="flex-grow flex items-center justify-center p-6">
          <div className="w-full max-w-lg">
            {/* Carte avec effet glassmorphism */}
            <div className="bg-white/5 backdrop-blur-lg rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              {/* Bandeau supérieur coloré */}
              <div className="h-2 bg-gradient-to-r from-indigo-500 to-purple-600"></div>
              
              <div className="p-8">
                <div className="text-center mb-8">
                  <h1 className="text-4xl font-bold text-white mb-2">
                    Bonjour, <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-300">{user?.name || 'Utilisateur'}</span>
                  </h1>
                  <p className="text-gray-300 text-lg">
                    Que souhaitez-vous faire aujourd'hui ?
                  </p>
                </div>
  
                <div className="space-y-5">
                  <button
                    onClick={() => navigate('/user/tickets')}
                    className="w-full group relative overflow-hidden rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 p-5 transition-all duration-300 flex items-center"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="relative z-10 flex items-center">
                      <div className="p-3 rounded-lg bg-indigo-500/10 text-indigo-300 mr-4 group-hover:bg-indigo-500/20 transition-colors">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                      </div>
                      <div className="text-left">
                        <h3 className="font-medium text-white">Voir mes tickets</h3>
                        <p className="text-sm text-gray-400">
                          {userRole === 'developpeur' 
                            ? "Consulter les tickets assignés" 
                            : "Suivre vos demandes"}
                        </p>
                      </div>
                    </div>
                    <div className="ml-auto text-gray-400 group-hover:text-white transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </button>
  
                  {userRole === 'client' && (
                    <button
                      onClick={() => navigate('/create-ticket')}
                      className="w-full group relative overflow-hidden rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 p-5 transition-all duration-300 flex items-center"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <div className="relative z-10 flex items-center">
                        <div className="p-3 rounded-lg bg-purple-500/10 text-purple-300 mr-4 group-hover:bg-purple-500/20 transition-colors">
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                          </svg>
                        </div>
                        <div className="text-left">
                          <h3 className="font-medium text-white">Créer un ticket</h3>
                          <p className="text-sm text-gray-400">
                            Nouvelle demande d'assistance
                          </p>
                        </div>
                      </div>
                      <div className="ml-auto text-gray-400 group-hover:text-white transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </button>
                  )}
                </div>
              </div>
            </div>
  
            {/* Signature discrète en bas */}
            <div className="mt-8 text-center">
              <p className="text-gray-500 text-sm">Bienvenue sur votre espace personnel</p>
            </div>
          </div>
        </div>
      </div>
    
  );
};

export default UserHome;