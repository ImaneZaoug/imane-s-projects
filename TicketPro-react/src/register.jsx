import React, { useState } from 'react';
import { registerUser } from '../api/auth';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    description: '',
    telephone: '',
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await registerUser(formData);
      alert('Inscription réussie !');
    } catch (error) {
      alert('Erreur lors de l’inscription.');
      console.error(error);
    }
  };

  return (
    <div>
      <h2>Inscription</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="description" placeholder="Nom et prénom" onChange={handleChange} required />
        <input type="text" name="telephone" placeholder="Téléphone" onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
        <input type="password" name="password" placeholder="Mot de passe" onChange={handleChange} required />
        <button type="submit">S'inscrire</button>
      </form>
    </div>
  );
};

export default RegisterPage;
