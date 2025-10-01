import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const PrestatairesList = () => {
  const [prestataires, setPrestataires] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchPrestataires();
  }, []);

  const fetchPrestataires = () => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert("Veuillez vous connecter.");
      return navigate('/login');
    }

    axios.get('http://localhost:8000/api/prestataires', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    .then(response => setPrestataires(response.data))
    .catch(error => {
      console.error('Erreur lors du chargement des prestataires:', error);
      if (error.response?.status === 401) {
        alert("Session expirée. Veuillez vous reconnecter.");
        navigate('/login');
      }
    });
  };

  const handleDelete = (id) => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert("Non autorisé.");
      return;
    }

    if (window.confirm("Voulez-vous vraiment supprimer ce prestataire ?")) {
      axios.delete(`http://localhost:8000/api/prestataires/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      .then(() => fetchPrestataires())
      .catch(error => {
        console.error("Erreur lors de la suppression :", error);
        if (error.response?.status === 401) {
          alert("Session expirée. Veuillez vous reconnecter.");
          navigate('/login');
        }
      });
    }
  };

  const handleEdit = (id) => {
    navigate(`/prestataires/edit/${id}`);
  };

  const handleAdd = () => {
    navigate('/prestataires/add');
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Liste des Prestataires</h1>
        <button
          onClick={handleAdd}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Ajouter un Prestataire
        </button>
      </div>

      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Téléphone</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {prestataires.map(prestataire => (
              <tr key={prestataire.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{prestataire.id}</td>
                <td className="px-6 py-4 text-sm text-gray-800">{prestataire.description}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{prestataire.tel}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{prestataire.email}</td>
                <td className="px-6 py-4 text-sm text-gray-800">
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEdit(prestataire.id)}
                      className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                    >
                      Modifier
                    </button>
                    <button
                      onClick={() => handleDelete(prestataire.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    >
                      Supprimer
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PrestatairesList;
