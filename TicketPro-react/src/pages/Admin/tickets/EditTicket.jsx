import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

const EditTicket = () => {
  const [ticket, setTicket] = useState({
    description: '',
    date_creation: '',
    project_id: '',
    statut_id: ''
  });

  const { id } = useParams(); // Récupérer l'ID du ticket dans l'URL
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:8000/api/tickets/${id}`)
      .then(response => setTicket(response.data))
      .catch(error => console.error('Error loading ticket:', error));
  }, [id]);

  const handleChange = (e) => {
    setTicket({ ...ticket, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    axios.put(`http://localhost:8000/api/tickets/${id}`, ticket)
      .then(() => {
        alert('Ticket updated successfully!');
        navigate('/Admin/tickets'); // Rediriger vers la liste des tickets
      })
      .catch(error => {
        console.error('Error updating ticket:', error);
        alert('Error updating the ticket');
      });
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Modifier Ticket</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <textarea
          name="description"
          value={ticket.description}
          onChange={handleChange}
          placeholder="Description"
          className="w-full px-4 py-2 border rounded"
          required
        />
        <input
          type="text"
          name="date_creation"
          value={ticket.date_creation}
          onChange={handleChange}
          placeholder="Date de création"
          className="w-full px-4 py-2 border rounded"
          required
        />
        <input
          type="text"
          name="project_id"
          value={ticket.project_id}
          onChange={handleChange}
          placeholder="ID du projet"
          className="w-full px-4 py-2 border rounded"
          required
        />
        <input
          type="text"
          name="statut_id"
          value={ticket.statut_id}
          onChange={handleChange}
          placeholder="ID du statut"
          className="w-full px-4 py-2 border rounded"
          required
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Modifier le Ticket
        </button>
      </form>
    </div>
  );
};

export default EditTicket;
