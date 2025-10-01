import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const NavUser = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('userId');
    navigate('/login');
  };

  return (
    <nav className="bg-gray-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <Link to="/user" className="text-xl font-bold text-indigo-400">
              DevPanel
            </Link>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-4">
              <Link 
                to="/user" 
                className="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-800 transition-colors"
                activeClassName="bg-gray-800"
              >
                Accueil
              </Link>
              <Link 
                to="/user/tickets" 
                className="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-800 transition-colors"
              >
                Mes Tickets
              </Link>
              <Link 
                to="/user/profile" 
                className="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-800 transition-colors"
              >
                Mon Profil
              </Link>
            </div>
          </div>
          
          <button
            onClick={handleLogout}
            className="ml-4 px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
          >
            Déconnexion
          </button>
        </div>
      </div>
    </nav>
  );
};

export default NavUser;