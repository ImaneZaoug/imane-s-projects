import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import NavPrestataire from './NavPrestataire.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

const Profile = () => {
  const navigate = useNavigate();
  const [prestataire, setPrestataire] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const prestataireId = localStorage.getItem('prestataireId');
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchPrestataireData = async () => {
      if (!prestataireId || !token) {
        navigate('/login');
        return;
      }

      try {
        setIsLoading(true);
        const response = await axios.get(`http://localhost:8000/api/prestataires/${prestataireId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setPrestataire(response.data);
        localStorage.setItem('prestataire', JSON.stringify(response.data));
      } catch (error) {
        console.error('Erreur de chargement:', error);
        setError("Erreur lors du chargement du profil. Vérifiez vos informations d'authentification.");
        navigate('/login');
      } finally {
        setIsLoading(false);
      }
    };

    const storedData = localStorage.getItem('prestataire');
    if (storedData) {
      try {
        const parsed = JSON.parse(storedData);
        setPrestataire(parsed);
      } catch (e) {
        console.error("Erreur de parsing des données locales", e);
        fetchPrestataireData();
      }
    } else {
      fetchPrestataireData();
    }
  }, [navigate, prestataireId, token]);

  if (isLoading && !prestataire) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Chargement...</span>
        </div>
      </div>
    );
  }

  if (!prestataire) {
    return (
      <div className="alert alert-danger">
        Impossible de charger les données du prestataire.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-purple-100">
    <NavPrestataire />
    
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* En-tête de la page */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Mon Profil</h1>
        <p className="mt-2 text-lg text-gray-600">Informations sur votre compte prestataire</p>
      </div>
  
      {/* Message d'erreur */}
      {error && (
        <div className="mb-6 p-4 bg-red-100 border-l-4 border-red-500 text-red-700 rounded-lg flex justify-between items-center">
          <div>{error}</div>
          <button 
            onClick={() => setError(null)}
            className="text-red-700 hover:text-red-900"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      )}
  
      {/* Carte principale */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        {/* En-tête de la carte avec dégradé violet */}
        <div className="bg-gradient-to-r from-purple-600 to-purple-800 p-6 text-white">
          <div className="flex items-center space-x-4">
            <div className="bg-white p-2 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <div>
              <h2 className="text-xl font-bold">{prestataire.description || 'Prestataire'}</h2>
              <p className="text-purple-100">{prestataire.email || 'Email non spécifié'}</p>
            </div>
          </div>
        </div>
  
        {/* Corps de la carte */}
        <div className="p-6">
          <div className="space-y-4">
            {/* Section Informations */}
            <div className="border-b border-gray-200 pb-4">
              <h3 className="text-lg font-medium text-gray-900 mb-3">Informations personnelles</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm font-medium text-gray-500">Description</p>
                  <p className="mt-1 text-gray-900">{prestataire.description || 'Non spécifiée'}</p>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm font-medium text-gray-500">Email</p>
                  <p className="mt-1 text-gray-900">{prestataire.email || 'Non spécifié'}</p>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm font-medium text-gray-500">Téléphone</p>
                  <p className="mt-1 text-gray-900">{prestataire.tel || 'Non spécifié'}</p>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm font-medium text-gray-500">Date d'inscription</p>
                  <p className="mt-1 text-gray-900">
                    {prestataire.created_at ? new Date(prestataire.created_at).toLocaleDateString() : 'Non spécifiée'}
                  </p>
                </div>
              </div>
            </div>
  
          
          </div>
        </div>
      </div>
    </div>
  </div>
  );
};

export default Profile;
