import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Table, Spinner, Alert, Button, Badge, Modal, Form } from 'react-bootstrap';
import axios from 'axios';
import NavUser from './NavUser';

const UserTickets = () => {
  // États initiaux
  const [tickets, setTickets] = useState([]);
  const [statuts, setStatuts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [showResponseModal, setShowResponseModal] = useState(false);
  const [currentTicket, setCurrentTicket] = useState(null);
  const [selectedStatutId, setSelectedStatutId] = useState('');
  const [response, setResponse] = useState('');
  const [apiMessage, setApiMessage] = useState('');

  // Récupération des infos utilisateur
  const navigate = useNavigate();
  const userId = localStorage.getItem('userId');
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user'));
  const userRole = user?.role;

  // Fonction pour formater les dates
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Chargement des données
  useEffect(() => {
    if (!userId || !token) {
      navigate('/login');
      return;
    }

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Fetch tickets and statuses sequentially
        const ticketsResponse = await axios.get(`http://localhost:8000/api/users/${userId}/tickets`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        const statutsResponse = await axios.get('http://localhost:8000/api/statuts', {
          headers: { Authorization: `Bearer ${token}` }
        });

        setTickets(ticketsResponse.data.map(ticket => ({
          ...ticket,
          formattedDate: formatDate(ticket.date_creation)
        })));

        setStatuts(statutsResponse.data);
      } catch (err) {
        console.error('Erreur:', err);
        setError(err.response?.data?.message || "Erreur lors du chargement des données");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [userId, token, navigate]);

  // Gestion de la modification du statut
  const handleEditStatusClick = (ticket) => {
    setCurrentTicket(ticket);
    setSelectedStatutId(ticket.statut?.id || '');
    setShowStatusModal(true);
    setApiMessage('');
  };

  // Gestion de la modification de la réponse
  const handleEditResponseClick = (ticket) => {
    setCurrentTicket(ticket);
    setResponse(ticket.reponse || '');
    setShowResponseModal(true);
    setApiMessage('');
  };

  const handleSaveStatus = async () => {
    try {
      setApiMessage('');
      const response = await axios.patch(
        `http://localhost:8000/api/tickets/${currentTicket.id}`,
        { statut_id: selectedStatutId },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      // Mise à jour optimiste de l'état local
      setTickets(tickets.map(ticket => 
        ticket.id === currentTicket.id
          ? { 
              ...ticket, 
              statut: statuts.find(s => s.id === parseInt(selectedStatutId))
            }
          : ticket
      ));

      setApiMessage(response.data.message || "Statut mis à jour avec succès");
      setTimeout(() => {
        setShowStatusModal(false);
      }, 1500);
    } catch (err) {
      console.error('Erreur de mise à jour:', err);
      setApiMessage(err.response?.data?.message || "Échec de la mise à jour du statut");
    }
  };

  const handleSaveResponse = async () => {
    try {
      setApiMessage('');
      const apiResponse = await axios.patch(
        `http://localhost:8000/api/tickets/${currentTicket.id}`,
        { 
          reponse: response,
          statut_id: currentTicket.statut.id // Garde le statut existant
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );
  
      setTickets(tickets.map(ticket => 
        ticket.id === currentTicket.id
          ? { ...ticket, reponse: response }
          : ticket
      ));
  
      setApiMessage("Réponse mise à jour avec succès");
      setTimeout(() => setShowResponseModal(false), 1500);
    } catch (err) {
      console.error('Erreur:', err);
      setApiMessage(err.response?.data?.message || "Erreur lors de la mise à jour");
    }
  };

  // Fonction pour les couleurs des badges
  const getStatusBadgeColor = (status) => {
    if (!status) return 'secondary';

    switch (status.toLowerCase()) {
      case 'nouveau':
      case 'a realiser':
        return 'primary';
      case 'en cours':
        return 'warning';
      case 'clôturé':
        return 'success';
      case 'annulé':
        return 'dark';
      default:
        return 'secondary';
    }
  };

  // Affichage pendant le chargement
  if (loading) {
    return (
      <div className="min-vh-100 bg-light">
        <NavUser />
        <Container className="d-flex justify-content-center align-items-center" style={{ height: '80vh' }}>
          <Spinner animation="border" variant="primary" />
        </Container>
      </div>
    );
  }

  // Affichage en cas d'erreur
  if (error) {
    return (
      <div className="min-vh-100 bg-light">
        <NavUser />
        <Container className="py-5">
          <Alert variant="danger" className="shadow">
            <Alert.Heading>Erreur</Alert.Heading>
            <p>{error}</p>
            <Button variant="outline-danger" onClick={() => window.location.reload()}>
              Réessayer
            </Button>
          </Alert>
        </Container>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <NavUser />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">My Tickets</h2>
          {userRole === 'client' && (
            <button
              onClick={() => navigate('/create-ticket')}
              className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors"
            >
              Create Ticket
            </button>
          )}
        </div>

        {tickets.length === 0 ? (
          <div className="bg-white p-6 rounded-lg shadow-md">
            <p className="text-gray-600">
              {userRole === 'developpeur' 
                ? "No tickets currently assigned to you" 
                : "You haven't created any tickets yet"}
            </p>
          </div>
        ) : (
          <div className="bg-white shadow overflow-hidden rounded-lg">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Provider</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Project</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Response</th>

                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {tickets.map(ticket => (
                    <tr key={ticket.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{ticket.id}</td>
                      <td className="px-6 py-4 text-sm text-gray-900 max-w-xs">{ticket.description}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {ticket.prestataire?.description || 'Unassigned'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {ticket.project?.description || 'N/A'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <span className={`px-2 py-1 text-xs font-semibold rounded-full bg-${getStatusBadgeColor(ticket.statut?.libelle)}-100 text-${getStatusBadgeColor(ticket.statut?.libelle)}-800`}>
                            {ticket.statut?.libelle || 'Unknown'}
                          </span>
                          {userRole === 'developpeur' && (
                            <button
                              onClick={() => handleEditStatusClick(ticket)}
                              className="ml-2 text-indigo-600 hover:text-indigo-900"
                              title="Edit status"
                            >
                              ✏️
                            </button>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {ticket.formattedDate}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        <div className="flex items-center">
                          <span className="truncate max-w-xs">{ticket.reponse || 'Pending'}</span>
                          {userRole === 'developpeur' && (
                            <button
                              onClick={() => handleEditResponseClick(ticket)}
                              className="ml-2 text-indigo-600 hover:text-indigo-900"
                              title="Edit response"
                            >
                              ✏️
                            </button>
                          )}
                        </div>
                      </td>
                     
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Status Modal */}
        {showStatusModal && (
          <div className="fixed z-10 inset-0 overflow-y-auto">
            <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
              <div className="fixed inset-0 transition-opacity" aria-hidden="true">
                <div className="absolute inset-0 bg-gray-500 opacity-75"></div>
              </div>
              <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
              <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
                <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                  <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                    Update Status - Ticket #{currentTicket?.id}
                  </h3>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">New Status</label>
                    <select
                      value={selectedStatutId}
                      onChange={(e) => setSelectedStatutId(e.target.value)}
                      className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                    >
                      <option value="">Select a status</option>
                      {statuts.map(statut => (
                        <option key={statut.id} value={statut.id}>
                          {statut.libelle}
                        </option>
                      ))}
                    </select>
                  </div>
                  {apiMessage && (
                    <div className={`mt-3 p-3 rounded-md ${apiMessage.includes("Failed") ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
                      {apiMessage}
                    </div>
                  )}
                </div>
                <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                  <button
                    type="button"
                    onClick={handleSaveStatus}
                    className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-indigo-600 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:ml-3 sm:w-auto sm:text-sm"
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowStatusModal(false)}
                    className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Response Modal */}
        {showResponseModal && (
          <div className="fixed z-10 inset-0 overflow-y-auto">
            <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
              <div className="fixed inset-0 transition-opacity" aria-hidden="true">
                <div className="absolute inset-0 bg-gray-500 opacity-75"></div>
              </div>
              <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
              <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full">
                <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                  <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                    Update Response - Ticket #{currentTicket?.id}
                  </h3>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Ticket Description</label>
                    <textarea
                      readOnly
                      value={currentTicket?.description || ''}
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                      rows="2"
                    />
                  </div>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Your Response</label>
                    <textarea
                      value={response}
                      onChange={(e) => setResponse(e.target.value)}
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                      rows="5"
                      placeholder="Enter your detailed response..."
                    />
                  </div>
                  {apiMessage && (
                    <div className={`mt-3 p-3 rounded-md ${apiMessage.includes("Failed") ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
                      {apiMessage}
                    </div>
                  )}
                </div>
                <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                  <button
                    type="button"
                    onClick={handleSaveResponse}
                    className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-green-600 text-base font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 sm:ml-3 sm:w-auto sm:text-sm"
                  >
                    Save Response
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowResponseModal(false)}
                    className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserTickets;



// import React, { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import NavUser from './NavUser';

// const UserTickets = () => {
//   const [tickets, setTickets] = useState([]);
//   const [statuts, setStatuts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [showStatusModal, setShowStatusModal] = useState(false);
//   const [showResponseModal, setShowResponseModal] = useState(false);
//   const [currentTicket, setCurrentTicket] = useState(null);
//   const [selectedStatutId, setSelectedStatutId] = useState('');
//   const [response, setResponse] = useState('');
//   const [apiMessage, setApiMessage] = useState('');

//   const navigate = useNavigate();
//   const userId = localStorage.getItem('userId');
//   const token = localStorage.getItem('token');
//   const user = JSON.parse(localStorage.getItem('user'));
//   const userRole = user?.role;

//   const formatDate = (dateString) => {
//     return new Date(dateString).toLocaleDateString('fr-FR', {
//       day: '2-digit',
//       month: '2-digit',
//       year: 'numeric',
//       hour: '2-digit',
//       minute: '2-digit'
//     });
//   };

//   useEffect(() => {
//     if (!userId || !token) {
//       navigate('/login');
//       return;
//     }

//     const fetchData = async () => {
//       try {
//         setLoading(true);
//         setError(null);

//         const [ticketsRes, statutsRes] = await Promise.all([
//           axios.get(`http://localhost:8000/api/users/${userId}/tickets`, {
//             headers: { Authorization: `Bearer ${token}` }
//           }),
//           axios.get('http://localhost:8000/api/statuts', {
//             headers: { Authorization: `Bearer ${token}` }
//           })
//         ]);

//         setTickets(ticketsRes.data.map(ticket => ({
//           ...ticket,
//           formattedDate: formatDate(ticket.date_creation)
//         })));

//         setStatuts(statutsRes.data);
//       } catch (err) {
//         console.error('Error:', err);
//         setError(err.response?.data?.message || "Error loading data");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, [userId, token, navigate]);

//   const handleEditStatusClick = (ticket) => {
//     setCurrentTicket(ticket);
//     setSelectedStatutId(ticket.statut?.id || '');
//     setShowStatusModal(true);
//     setApiMessage('');
//   };

//   const handleEditResponseClick = (ticket) => {
//     setCurrentTicket(ticket);
//     setResponse(ticket.reponse || '');
//     setShowResponseModal(true);
//     setApiMessage('');
//   };

//   const handleSaveStatus = async () => {
//     try {
//       setApiMessage('');
//       const res = await axios.patch(
//         `http://localhost:8000/api/tickets/${currentTicket.id}`,
//         { statut_id: selectedStatutId },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             'Content-Type': 'application/json'
//           }
//         }
//       );

//       setTickets(tickets.map(ticket => 
//         ticket.id === currentTicket.id
//           ? { 
//               ...ticket, 
//               statut: statuts.find(s => s.id === parseInt(selectedStatutId))
//             }
//           : ticket
//       ));

//       setApiMessage(res.data.message || "Status updated successfully");
//       setTimeout(() => setShowStatusModal(false), 1500);
//     } catch (err) {
//       console.error('Update error:', err);
//       setApiMessage(err.response?.data?.message || "Failed to update status");
//     }
//   };

//   const handleSaveResponse = async () => {
//     try {
//       setApiMessage('');
//       const res = await axios.patch(
//         `http://localhost:8000/api/tickets/${currentTicket.id}/response`,
//         { reponse: response },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             'Content-Type': 'application/json'
//           }
//         }
//       );

//       setTickets(tickets.map(ticket => 
//         ticket.id === currentTicket.id
//           ? { ...ticket, reponse: response }
//           : ticket
//       ));

//       setApiMessage(res.data.message || "Response updated successfully");
//       setTimeout(() => setShowResponseModal(false), 1500);
//     } catch (err) {
//       console.error('Error:', err);
//       setApiMessage(err.response?.data?.message || "Failed to update response");
//     }
//   };

//   const getStatusBadgeColor = (status) => {
//     if (!status) return 'gray';
//     switch (status.toLowerCase()) {
//       case 'nouveau': return 'blue';
//       case 'a realiser': return 'purple';
//       case 'en cours': return 'yellow';
//       case 'clôturé': return 'green';
//       case 'annulé': return 'red';
//       default: return 'gray';
//     }
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-100">
//         <NavUser />
//         <div className="flex justify-center items-center h-96">
//           <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="min-h-screen bg-gray-100">
//         <NavUser />
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//           <div className="bg-red-50 border-l-4 border-red-400 p-4">
//             <div className="flex">
//               <div className="flex-shrink-0">
//                 <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
//                   <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
//                 </svg>
//               </div>
//               <div className="ml-3">
//                 <p className="text-sm text-red-700">{error}</p>
//               </div>
//               <button 
//                 onClick={() => window.location.reload()}
//                 className="ml-auto px-3 py-1 text-sm text-red-700 hover:text-red-900"
//               >
//                 Retry
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-100">
//       <NavUser />
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         <div className="flex justify-between items-center mb-6">
//           <h2 className="text-2xl font-bold text-gray-900">My Tickets</h2>
//           {userRole === 'client' && (
//             <button
//               onClick={() => navigate('/create-ticket')}
//               className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors"
//             >
//               Create Ticket
//             </button>
//           )}
//         </div>

//         {tickets.length === 0 ? (
//           <div className="bg-white p-6 rounded-lg shadow-md">
//             <p className="text-gray-600">
//               {userRole === 'developpeur' 
//                 ? "No tickets currently assigned to you" 
//                 : "You haven't created any tickets yet"}
//             </p>
//           </div>
//         ) : (
//           <div className="bg-white shadow overflow-hidden rounded-lg">
//             <div className="overflow-x-auto">
//               <table className="min-w-full divide-y divide-gray-200">
//                 <thead className="bg-gray-50">
//                   <tr>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Provider</th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Project</th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Response</th>
//                     {userRole === 'developpeur' && (
//                       <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
//                     )}
//                   </tr>
//                 </thead>
//                 <tbody className="bg-white divide-y divide-gray-200">
//                   {tickets.map(ticket => (
//                     <tr key={ticket.id} className="hover:bg-gray-50">
//                       <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{ticket.id}</td>
//                       <td className="px-6 py-4 text-sm text-gray-900 max-w-xs">{ticket.description}</td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
//                         {ticket.prestataire?.description || 'Unassigned'}
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
//                         {ticket.project?.description || 'N/A'}
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <div className="flex items-center">
//                           <span className={`px-2 py-1 text-xs font-semibold rounded-full bg-${getStatusBadgeColor(ticket.statut?.libelle)}-100 text-${getStatusBadgeColor(ticket.statut?.libelle)}-800`}>
//                             {ticket.statut?.libelle || 'Unknown'}
//                           </span>
//                           {userRole === 'developpeur' && (
//                             <button
//                               onClick={() => handleEditStatusClick(ticket)}
//                               className="ml-2 text-indigo-600 hover:text-indigo-900"
//                               title="Edit status"
//                             >
//                               ✏️
//                             </button>
//                           )}
//                         </div>
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
//                         {ticket.formattedDate}
//                       </td>
//                       <td className="px-6 py-4 text-sm text-gray-900">
//                         <div className="flex items-center">
//                           <span className="truncate max-w-xs">{ticket.reponse || 'Pending'}</span>
//                           {userRole === 'developpeur' && (
//                             <button
//                               onClick={() => handleEditResponseClick(ticket)}
//                               className="ml-2 text-indigo-600 hover:text-indigo-900"
//                               title="Edit response"
//                             >
//                               ✏️
//                             </button>
//                           )}
//                         </div>
//                       </td>
//                       {userRole === 'developpeur' && (
//                         <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
//                           <div className="flex space-x-2">
//                             <button
//                               onClick={() => handleEditStatusClick(ticket)}
//                               className="text-indigo-600 hover:text-indigo-900"
//                             >
//                               Status
//                             </button>
//                             <button
//                               onClick={() => handleEditResponseClick(ticket)}
//                               className="text-green-600 hover:text-green-900"
//                             >
//                               Response
//                             </button>
//                           </div>
//                         </td>
//                       )}
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         )}

//         {/* Status Modal */}
//         {showStatusModal && (
//           <div className="fixed z-10 inset-0 overflow-y-auto">
//             <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
//               <div className="fixed inset-0 transition-opacity" aria-hidden="true">
//                 <div className="absolute inset-0 bg-gray-500 opacity-75"></div>
//               </div>
//               <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
//               <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
//                 <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
//                   <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
//                     Update Status - Ticket #{currentTicket?.id}
//                   </h3>
//                   <div className="mb-4">
//                     <label className="block text-sm font-medium text-gray-700 mb-1">New Status</label>
//                     <select
//                       value={selectedStatutId}
//                       onChange={(e) => setSelectedStatutId(e.target.value)}
//                       className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
//                     >
//                       <option value="">Select a status</option>
//                       {statuts.map(statut => (
//                         <option key={statut.id} value={statut.id}>
//                           {statut.libelle}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                   {apiMessage && (
//                     <div className={`mt-3 p-3 rounded-md ${apiMessage.includes("Failed") ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
//                       {apiMessage}
//                     </div>
//                   )}
//                 </div>
//                 <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
//                   <button
//                     type="button"
//                     onClick={handleSaveStatus}
//                     className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-indigo-600 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:ml-3 sm:w-auto sm:text-sm"
//                   >
//                     Save
//                   </button>
//                   <button
//                     type="button"
//                     onClick={() => setShowStatusModal(false)}
//                     className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
//                   >
//                     Cancel
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Response Modal */}
//         {showResponseModal && (
//           <div className="fixed z-10 inset-0 overflow-y-auto">
//             <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
//               <div className="fixed inset-0 transition-opacity" aria-hidden="true">
//                 <div className="absolute inset-0 bg-gray-500 opacity-75"></div>
//               </div>
//               <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
//               <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full">
//                 <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
//                   <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
//                     Update Response - Ticket #{currentTicket?.id}
//                   </h3>
//                   <div className="mb-4">
//                     <label className="block text-sm font-medium text-gray-700 mb-1">Ticket Description</label>
//                     <textarea
//                       readOnly
//                       value={currentTicket?.description || ''}
//                       className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
//                       rows="2"
//                     />
//                   </div>
//                   <div className="mb-4">
//                     <label className="block text-sm font-medium text-gray-700 mb-1">Your Response</label>
//                     <textarea
//                       value={response}
//                       onChange={(e) => setResponse(e.target.value)}
//                       className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
//                       rows="5"
//                       placeholder="Enter your detailed response..."
//                     />
//                   </div>
//                   {apiMessage && (
//                     <div className={`mt-3 p-3 rounded-md ${apiMessage.includes("Failed") ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
//                       {apiMessage}
//                     </div>
//                   )}
//                 </div>
//                 <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
//                   <button
//                     type="button"
//                     onClick={handleSaveResponse}
//                     className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-green-600 text-base font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 sm:ml-3 sm:w-auto sm:text-sm"
//                   >
//                     Save Response
//                   </button>
//                   <button
//                     type="button"
//                     onClick={() => setShowResponseModal(false)}
//                     className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
//                   >
//                     Cancel
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default UserTickets;
