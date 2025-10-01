import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

const EditPrestataire = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const [prestataire, setPrestataire] = useState({
    description: '',
    tel: '',
    email: '',
    password: ''
  });

  // Charger les données existantes du prestataire
  useEffect(() => {
    axios.get(`http://localhost:8000/api/prestataires/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    .then(res => setPrestataire(res.data))
    .catch(err => console.error('Erreur lors du chargement :', err));
  }, [id, token]);

  const handleChange = (e) => {
    setPrestataire({ ...prestataire, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    axios.put(`http://localhost:8000/api/prestataires/${id}`, prestataire, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    .then(() => {
      alert("Prestataire mis à jour !");
      navigate('/Admin/prestataires');
    })
    .catch(err => {
      console.error("Erreur lors de la mise à jour :", err);
      alert("Erreur lors de la mise à jour !");
    });
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded shadow mt-6">
      <h2 className="text-xl font-bold mb-4">Modifier Prestataire</h2>
      <form onSubmit={handleSubmit}>
        <label className="block mb-2">Description</label>
        <input
          name="description"
          value={prestataire.description}
          onChange={handleChange}
          className="w-full p-2 border rounded mb-4"
        />

        <label className="block mb-2">Téléphone</label>
        <input
          name="tel"
          value={prestataire.tel}
          onChange={handleChange}
          className="w-full p-2 border rounded mb-4"
        />

        <label className="block mb-2">Email</label>
        <input
          name="email"
          type="email"
          value={prestataire.email}
          onChange={handleChange}
          className="w-full p-2 border rounded mb-4"
        />

        <label className="block mb-2">Mot de passe (laisser vide si inchangé)</label>
        <input
          name="password"
          type="password"
          value={prestataire.password || ''}
          onChange={handleChange}
          className="w-full p-2 border rounded mb-6"
        />

        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Enregistrer
        </button>
      </form>
    </div>
  );
};

export default EditPrestataire;
