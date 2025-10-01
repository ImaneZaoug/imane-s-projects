import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AjouterProject = () => {
  const navigate = useNavigate();
  const [prestataires, setPrestataires] = useState([]);
  const [formData, setFormData] = useState({
    description: '',
    date_debut: '',
    date_fin: '',
    prestataire_id: ''
  });

  useEffect(() => {
    axios.get('http://localhost:8000/api/prestataires')
      .then(response => setPrestataires(response.data))
      .catch(error => console.error('Error loading prestataires:', error));
  }, []);

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post('http://localhost:8000/api/projects', formData)
      .then(() => {
        alert("Projet ajouté !");
        navigate('/Admin/projects');
      })
      .catch(error => {
        console.error('Erreur:', error);
        alert("Erreur lors de l'ajout du projet !");
      });
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 bg-white p-6 shadow rounded">
      <h2 className="text-xl font-bold text-center mb-6 text-gray-800">Ajouter un Projet</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Description</label>
          <input
            type="text"
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Date Début</label>
          <input
            type="date"
            name="date_debut"
            value={formData.date_debut}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Date Fin</label>
          <input
            type="date"
            name="date_fin"
            value={formData.date_fin}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
            required
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium mb-1">Prestataire</label>
          <select
            name="prestataire_id"
            value={formData.prestataire_id}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
            required
          >
            <option value="">-- Choisir un prestataire --</option>
            {prestataires.map(p => (
              <option key={p.id} value={p.id}>{p.description}</option>
            ))}
          </select>
        </div>

        <div className="text-center">
          <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
            Ajouter
          </button>
        </div>
      </form>
    </div>
  );
};

export default AjouterProject;
