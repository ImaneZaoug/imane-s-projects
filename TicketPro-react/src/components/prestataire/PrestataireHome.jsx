import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';  // Use NavLink for active state
import axios from 'axios';
import NavPrestataire from './NavPrestataire.jsx';

const PrestataireHome = () => {
  const navigate = useNavigate();
  const [prestataire, setPrestataire] = useState(null);

  const prestataireId = localStorage.getItem('prestataireId');
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchPrestataireData = async () => {
      if (!prestataireId || !token) {
        navigate('/login');
        return;
      }

      try {
        const response = await axios.get(`http://localhost:8000/api/prestataires/${prestataireId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        
        const data = response.data;
        setPrestataire(data);
        localStorage.setItem('prestataire', JSON.stringify(data));
      } catch (error) {
        console.error('Erreur de chargement:', error);
        navigate('/login'); // redirect on error
      }
    };

    fetchPrestataireData(); // always fetch fresh data
  }, [navigate, prestataireId, token]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-purple-100">
      <NavPrestataire />
      <Container className="py-8">
        <div className="text-center mb-8">
          <div className="mx-auto w-24 h-24 bg-white rounded-full shadow-md flex items-center justify-center mb-4 ring-2 ring-purple-200">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
            Bonjour, <span className="text-purple-600">{prestataire?.description || 'Prestataire'}</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Que souhaitez-vous faire aujourd'hui ?
          </p>
        </div>

        <div className="text-center mt-8">
          <NavLink 
            to="/create-ticket"  // Use NavLink instead of Link
            className="inline-flex items-center px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all duration-200"
            activeClassName="bg-purple-800"  // Active state class
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Créer un ticket
          </NavLink>
        </div>
      </Container>
    </div>
  );
};

export default PrestataireHome;
