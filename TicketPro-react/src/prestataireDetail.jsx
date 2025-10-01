import React, { useState } from 'react';

const PrestataireDetails = () => {
  const [formData, setFormData] = useState({
    titre: '',
    description: '',
    statut: 'à réaliser',
  });

  const [submitted, setSubmitted] = useState(false);

  const prestataire = {
    id: 12,
    nom: 'John Dev',
    description: 'Développeur full-stack',
    telephone: '0601020304',
    email: 'john@dev.com',
    projets: ['Gestion RH', 'E-Commerce', 'Application Mobile'],
    tickets: [],
  };

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    prestataire.tickets.push(formData);
    setSubmitted(true);
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md max-w-4xl mx-auto">
      {/* Navbar */}
      <nav className="flex justify-between items-center mb-6 border-b pb-4">
        <button onClick={() => window.location.href = '/'} className="bg-blue-500 text-white px-4 py-2 rounded">🏠 Home</button>
        <div className="flex gap-4">
          <button onClick={() => setSubmitted(false)} className="bg-green-500 text-white px-4 py-2 rounded">Créer un Ticket</button>
          <button onClick={() => setSubmitted(true)} className="bg-yellow-500 text-white px-4 py-2 rounded">Terminer</button>
        </div>
      </nav>

      {/* Infos personnelles */}
      <h2 className="text-2xl font-bold mb-4">👤 Informations du Prestataire</h2>
      <p><strong>ID:</strong> {prestataire.id}</p>
      <p><strong>Nom:</strong> {prestataire.nom}</p>
      <p><strong>Description:</strong> {prestataire.description}</p>
      <p><strong>Téléphone:</strong> {prestataire.telephone}</p>
      <p><strong>Email:</strong> {prestataire.email}</p>

      {/* Projets */}
      <div className="mt-6">
        <h3 className="text-xl font-semibold mb-2">📁 Projets déposés</h3>
        <ul className="list-disc ml-6">
          {prestataire.projets.map((proj, i) => <li key={i}>{proj}</li>)}
        </ul>
      </div>

      {/* Ticket creation or display */}
      <div className="mt-6">
        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <h3 className="text-lg font-bold">🎫 Création de Ticket</h3>
            <input
              type="text"
              name="titre"
              placeholder="Titre du ticket"
              onChange={handleChange}
              className="w-full border p-2"
              required
            />
            <textarea
              name="description"
              placeholder="Description"
              onChange={handleChange}
              className="w-full border p-2"
              required
            />
            <select name="statut" value={formData.statut} onChange={handleChange} className="w-full border p-2">
              <option value="à réaliser">À réaliser</option>
              <option value="en cours">En cours</option>
              <option value="terminé">Terminé</option>
            </select>
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Envoyer</button>
          </form>
        ) : (
          <div className="border mt-4 p-4 rounded bg-gray-50">
            <h3 className="text-lg font-bold mb-2">📄 Détails du Ticket Soumis</h3>
            <p><strong>Titre:</strong> {formData.titre}</p>
            <p><strong>Description:</strong> {formData.description}</p>
            <p><strong>Statut:</strong> {formData.statut}</p>
          </div>
        )}
      </div>

      {/* Tickets historiques */}
      <div className="mt-6">
        <h3 className="text-xl font-semibold mb-2">🎟️ Tickets Enregistrés</h3>
        {prestataire.tickets.length === 0 ? (
          <p>Aucun ticket pour le moment.</p>
        ) : (
          <ul className="list-disc ml-6">
            {prestataire.tickets.map((t, index) => (
              <li key={index}>
                <strong>{t.titre}</strong> - {t.statut}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default PrestataireDetails;
