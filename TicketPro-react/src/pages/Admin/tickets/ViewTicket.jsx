import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

const ViewTicket = () => {
  const [ticket, setTicket] = useState(null);
  const { id } = useParams(); // Récupérer l'ID du ticket dans l'URL
  const navigate = useNavigate(); // Utiliser navigate pour rediriger

  useEffect(() => {
    axios.get(`http://localhost:8000/api/tickets/${id}`)
      .then(response => setTicket(response.data))
      .catch(error => console.error('Error loading ticket:', error));
  }, [id]);

  if (!ticket) {
    return <div>Loading...</div>; // Afficher un message de chargement si les données ne sont pas encore chargées
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Détails du Ticket</h1>
      <div className="space-y-4">
        <p><strong>ID:</strong> {ticket.id}</p>
        <p><strong>Description:</strong> {ticket.description}</p>
        <p><strong>Date de création:</strong> {ticket.date_creation}</p>
        <p><strong>Projet:</strong> {ticket.project?.description || 'N/A'}</p>
        <p><strong>Statut:</strong> {ticket.statut?.libelle || 'N/A'}</p>
      </div>
      
      {/* Bouton ou flèche pour revenir à la liste des tickets */}
      <button
        onClick={() => navigate('/Admin/tickets')}
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Retour à la liste
      </button>
    </div>
  );
};

export default ViewTicket;
