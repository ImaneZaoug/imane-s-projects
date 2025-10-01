


import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import AssignDeveloper from '../AssignDeveloper';

const TicketsList = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const fetchTickets = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:8000/api/tickets', {
        headers: { Authorization: `Bearer ${token}` }
      });

      console.log('API Response:', response.data); // Debug log
      
      if (!Array.isArray(response.data)) {
        throw new Error('Invalid data format from API');
      }
      
      setTickets(response.data);
    } catch (error) {
      console.error('Error loading tickets:', error);
      setError(error.response?.data?.message || "Failed to load tickets");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce ticket ?')) {
      try {
        await axios.delete(`http://localhost:8000/api/tickets/${id}`, axiosConfig);
        setTickets(tickets.filter(ticket => ticket.id !== id));
        alert('Ticket supprimé avec succès');
      } catch (error) {
        console.error('Erreur lors de la suppression:', error);
        alert("Erreur lors de la suppression du ticket");
      }
    }
  };

  const getStatusBadge = (status) => {
    if (!status) return <span className="px-2 py-1 text-xs rounded bg-gray-100 text-gray-800">-</span>;
    
    const statusClasses = {
      'nouveau': 'bg-blue-100 text-blue-800',
      'en cours': 'bg-yellow-100 text-yellow-800',
      'résolu': 'bg-green-100 text-green-800',
      'fermé': 'bg-gray-100 text-gray-800',
    };

    return (
      <span className={`px-2 py-1 text-xs rounded ${statusClasses[status.toLowerCase()] || 'bg-gray-100 text-gray-800'}`}>
        {status}
      </span>
    );
  };
  return (
    <div className=" max-w-7xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">🎫 All Tickets </h1>
      
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
        </div>
      ) : error ? (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6">
          <div className="flex items-center">
            <svg className="h-5 w-5 text-red-500 mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            <span>{error}</span>
          </div>
          <button 
            onClick={fetchTickets}
            className="mt-2 text-sm bg-red-100 px-3 py-1 rounded hover:bg-red-200"
          >
            Retry
          </button>
        </div>
      ) : (
        <div className="bg-white shadow rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Prestataire</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Developer</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Created</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>

                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Assignment</th>

                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {tickets.map(ticket => (
                  <tr key={ticket.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-800">{ticket.id}</td>
                    <td className="px-6 py-4 text-sm text-gray-800 max-w-xs truncate">
                      {ticket.description}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-800">
                      {ticket.prestataire ? (
                        <span className="font-medium">{ticket.prestataire.description}</span>
                      ) : (
                        <span className="text-red-500">SYSTEM ERROR</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-800">
                      {ticket.user ? (
                        <span>{ticket.user.name}</span>
                      ) : (
                        <span className="text-yellow-600">Pending Assignment</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-800">
                      {new Date(ticket.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      {getStatusBadge(ticket.statut?.libelle)}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-800 space-x-2">
                    
                  
                    <button 
                      onClick={() => handleDelete(ticket.id)}
                      className="text-red-600 hover:text-red-900"
                      title="Supprimer"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <AssignDeveloper 
                      ticketId={ticket.id}
                      currentDeveloper={ticket.user?.id}
                      onSuccess={fetchTickets} // Refresh list after assignment
                    />
                  </td>             
                       </tr>
                                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default TicketsList;
