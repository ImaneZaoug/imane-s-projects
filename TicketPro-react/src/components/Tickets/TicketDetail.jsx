import { useParams, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'

const TicketDetail = () => {
  const { id } = useParams(); // ✅ Pas besoin de typage ici
  const navigate = useNavigate();
  const [ticket, setTicket] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTicket = async () => {
      try {
        setIsLoading(true);
        
        // ✅ Si tu utilises un token pour l’authentification :
        const token = localStorage.getItem('token'); // ou autre méthode
        const response = await fetch(`/api/tickets/${id}`, {
          headers: {
            'Content-Type': 'application/json',
            ...(token && { 'Authorization': `Bearer ${token}` })
          }
        });

        if (!response.ok) throw new Error('Ticket non trouvé');
        const data = await response.json();
        setTicket(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Une erreur est survenue');
      } finally {
        setIsLoading(false);
      }
    };

    fetchTicket();
  }, [id]);

  // ✅ Chargement
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  // ✅ Erreur
  if (error) {
    return (
      <div className="bg-red-50 border-l-4 border-red-500 p-4">
        <p className="text-sm text-red-700">{error}</p>
        <button
          onClick={() => navigate(-1)}
          className="mt-4 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-md text-sm font-medium text-gray-700"
        >
          Retour
        </button>
      </div>
    );
  }

  // ✅ Vérification ticket
  if (!ticket) return null;

  // ✅ Affichage
  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <div className="flex justify-between items-start mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Ticket #{ticket.id}</h1>
        <button onClick={() => navigate(-1)} title="Fermer" className="text-gray-500 hover:text-gray-700">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div>
          <h2 className="text-lg font-semibold text-gray-700 mb-2">Informations générales</h2>
          <div className="space-y-3">
            <div>
              <p className="text-sm text-gray-500">Statut</p>
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                ticket.status === 'open' 
                  ? 'bg-green-100 text-green-800' 
                  : ticket.status === 'pending' 
                    ? 'bg-yellow-100 text-yellow-800' 
                    : 'bg-gray-100 text-gray-800'
              }`}>
                {ticket.status}
              </span>
            </div>
            <div>
              <p className="text-sm text-gray-500">Priorité</p>
              <p className="text-gray-800">{ticket.priority}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Date de création</p>
              <p className="text-gray-800">{new Date(ticket.createdAt).toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-gray-700 mb-2">Client</h2>
          <div className="space-y-3">
            <div>
              <p className="text-sm text-gray-500">Nom</p>
              <p className="text-gray-800">{ticket.customer?.name}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Email</p>
              <p className="text-gray-800">{ticket.customer?.email}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Téléphone</p>
              <p className="text-gray-800">{ticket.customer?.phone || 'Non renseigné'}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-lg font-semibold text-gray-700 mb-2">Sujet</h2>
        <p className="text-gray-800 font-medium">{ticket.subject}</p>
      </div>

      <div className="mb-8">
        <h2 className="text-lg font-semibold text-gray-700 mb-2">Description</h2>
        <div className="bg-gray-50 p-4 rounded-md">
          <p className="text-gray-800 whitespace-pre-line">{ticket.description}</p>
        </div>
      </div>

      <div className="flex justify-end space-x-3">
        <button
          onClick={() => navigate(-1)}
          className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-md text-sm font-medium text-gray-700"
        >
          Retour
        </button>
        <button
          onClick={() => navigate(`/tickets/${ticket.id}/edit`)}
          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-md text-sm font-medium text-white"
        >
          Modifier
        </button>
      </div>
    </div>
  );
};

export default TicketDetail;
