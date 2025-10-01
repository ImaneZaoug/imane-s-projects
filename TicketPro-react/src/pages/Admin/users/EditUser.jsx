import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

const EditUser = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    password: '' 
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  // Récupérer le token depuis le localStorage
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setIsLoading(true);
        const res = await axios.get(`http://localhost:8000/api/users/${id}`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        const { name, email } = res.data;
        setFormData({ name, email, password: '' });
        setError(null);
      } catch (err) {
        setError(err.response?.data?.message || "Erreur lors du chargement de l'utilisateur");
        console.error("Fetch user error:", err);
        
        // Si erreur 401 (non autorisé), rediriger vers la page de login
        if (err.response?.status === 401) {
          navigate('/login');
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchUser();
  }, [id, token, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const dataToSend = {
        name: formData.name,
        email: formData.email,
        ...(formData.password && { password: formData.password })
      };

      await axios.put(`http://localhost:8000/api/users/${id}`, dataToSend, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      setSuccess(true);
      setTimeout(() => {
        navigate('/Admin/users');
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || 
              err.message || 
              "Erreur lors de la modification");
      
      console.error("Update error:", err);
      
      // Si token expiré ou invalide
      if (err.response?.status === 401) {
        localStorage.removeItem('token');
        navigate('/login');
      }
    } finally {
      setIsLoading(false);
    }
  };


  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value });
  };
  if (isLoading && !formData.name) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-yellow-600"></div>
      </div>
    );
  }
  return (
   <div className="max-w-md mx-auto mt-10 bg-white p-8 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">Modifier Utilisateur</h2>
      {!token && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">
          Vous devez être connecté pour accéder à cette page
        </div>
      )}
      {success && (
        <div className="mb-4 p-3 bg-green-100 text-green-700 rounded">
          Utilisateur modifié avec succès! Redirection...
        </div>
      )}
      
      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
            Nom
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Nom complet"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
            required
          />
        </div>
        
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Adresse email"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
            required
          />
        </div>
        
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
            Nouveau mot de passe (facultatif)
          </label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Laissez vide pour ne pas modifier"
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
          />
          <p className="mt-1 text-xs text-gray-500">Minimum 8 caractères</p>
        </div>
        
        <div className="flex justify-between items-center pt-4">
          <button
            type="button"
            onClick={() => navigate('/Admin/users')}
            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
          >
            Annuler
          </button>
          <button
            type="submit"
            disabled={isLoading}
            className={`px-6 py-2 rounded-md text-white ${isLoading ? 'bg-yellow-400' : 'bg-yellow-600 hover:bg-yellow-700'} focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2`}
          >
            {isLoading ? 'En cours...' : 'Modifier'}
          </button>
        </div>
      </form>
    </div>    
  );
};

export default EditUser;


