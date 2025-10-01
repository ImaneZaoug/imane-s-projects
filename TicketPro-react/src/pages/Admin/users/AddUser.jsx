import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AddUser = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
    role: '',
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Check if passwords match
    if (formData.password !== formData.password_confirmation) {
      alert('Les mots de passe ne correspondent pas.');
      return;
    }

    // Remove password_confirmation from formData before sending it to the API
    const { password_confirmation, ...dataToSend } = formData;
    axios
    .post('http://localhost:8000/api/users', dataToSend, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    })
   // Send only necessary data
      .then(() => {
        alert('Utilisateur ajouté !');
        navigate('/Admin/users');
      })
      .catch((err) => {
        console.error(err);
        alert('Erreur lors de l\'ajout');
      });
  };
  

  return (
    <div className="max-w-xl mx-auto mt-10 bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Ajouter Utilisateur</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Nom"
          className="w-full px-4 py-2 border rounded"
          required
        />
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email"
          className="w-full px-4 py-2 border rounded"
          required
        />
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Mot de passe"
          className="w-full px-4 py-2 border rounded"
          required
        />
        <input
          type="password"
          name="password_confirmation"
          value={formData.password_confirmation}
          onChange={handleChange}
          placeholder="Confirmation du mot de passe"
          className="w-full px-4 py-2 border rounded"
          required
        />
        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded"
          required
        >
          <option value="">-- Choisir un rôle --</option>
          <option value="admin">Admin</option>
          <option value="prestataire">Prestataire</option>
          <option value="developpeur">Developpeur</option>
        </select>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Ajouter
        </button>
      </form>
    </div>
  );
};

export default AddUser;
