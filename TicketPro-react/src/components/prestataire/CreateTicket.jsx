import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Spinner } from 'react-bootstrap';
import axios from 'axios';
import NavPrestataire from './NavPrestataire';

const CreateTicket = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const prestataireFromState = location.state;
  const [token, setToken] = useState(localStorage.getItem("token"));
  const debug = true;

  // Vérification initiale du token
  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
  }, [token, navigate]);

  const [prestataireId, setPrestataireId] = useState(() => {
    const id = prestataireFromState?.id || localStorage.getItem("prestataire_id");
    if (prestataireFromState?.id) localStorage.setItem("prestataire_id", prestataireFromState.id);
    return id;
  });

  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState('');
  const [ticket, setTicket] = useState({
    description: '',
    creationDate: new Date().toISOString().split('T')[0],
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTicket(prev => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    const controller = new AbortController();
    
    const fetchProjects = async () => {
      if (!token) return;
      
      setIsLoading(true);
      try {
        if (debug) console.log("Fetching projects...");
        
        const response = await axios.get('http://localhost:8000/api/projects', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          signal: controller.signal,
          timeout: 10000
        });

        const filtered = response.data.filter(
          (p) => String(p.prestataire_id) === String(prestataireId)
        );

        setProjects(filtered);
        
        if (filtered.length === 0) {
          setError("Aucun projet disponible pour ce prestataire");
        } else {
          setError(null);
        }
      } catch (err) {
        if (err.response?.status === 401) {
          localStorage.removeItem("token");
          setToken(null);
          navigate('/login');
        } else if (!axios.isCancel(err)) {
          setError(err.response?.data?.message || "Erreur lors du chargement des projets");
        }
      } finally {
        setIsLoading(false);
      }
    };

    if (prestataireId && token) {
      fetchProjects();
    }

    return () => controller.abort();
  }, [prestataireId, token, navigate, debug]);

 
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const response = await axios.post('http://localhost:8000/api/tickets', {
        description: ticket.description,
        date_creation: ticket.creationDate,
        project_id: selectedProject,
      }, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        withCredentials: true
      });
  
      setSuccessMessage("Ticket créé avec succès !");
      setSubmitted(true);
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        navigate('/login');
        setError("Session expirée. Veuillez vous reconnecter.");
      } else {
        setError(err.response?.data?.message || "Erreur lors de la création du ticket");
      }
    } finally {
      setIsLoading(false);
    }
  };
  const selectedProjectDetails = projects.find(p => String(p.id) === String(selectedProject));

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-purple-100">
      <NavPrestataire/>
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Carte principale */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {/* En-tête avec dégradé violet */}
          <div className="bg-gradient-to-r from-purple-600 to-purple-800 p-6 text-white">
            <h2 className="text-2xl font-bold text-center">Créer un nouveau ticket</h2>
          </div>
          
          <div className="p-6">
            {/* Messages d'alerte */}
            {error && (
              <div className="mb-6 p-4 bg-red-100 border-l-4 border-red-500 text-red-700 rounded">
                <div className="flex justify-between items-center">
                  <span>{error}</span>
                  <button 
                    onClick={() => setError(null)} 
                    className="text-red-700 hover:text-red-900"
                  >
                    &times;
                  </button>
                </div>
              </div>
            )}
            
            {successMessage && (
              <div className="mb-6 p-4 bg-green-100 border-l-4 border-green-500 text-green-700 rounded">
                {successMessage}
              </div>
            )}

            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Champ Description */}
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Description du problème
                  </label>
                  <textarea
                    rows={4}
                    name="description"
                    value={ticket.description}
                    onChange={handleChange}
                    placeholder="Décrivez en détail le problème rencontré..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    required
                  />
                </div>

                {/* Champ Date */}
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Date de création
                  </label>
                  <input
                    type="date"
                    name="creationDate"
                    value={ticket.creationDate}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    required
                  />
                </div>

                {/* Sélection du Projet */}
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Projet associé
                  </label>
                  {isLoading ? (
                    <div className="flex items-center text-purple-600">
                      <Spinner animation="border" size="sm" className="mr-2" />
                      Chargement des projets...
                    </div>
                  ) : (
                    <select
                      value={selectedProject}
                      onChange={(e) => setSelectedProject(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      required
                      disabled={projects.length === 0}
                    >
                      <option value="">Sélectionnez un projet</option>
                      {projects.map((project) => (
                        <option key={project.id} value={project.id}>
                          {project.description} ({project.reference || project.id})
                        </option>
                      ))}
                    </select>
                  )}
                  
                </div>

                {/* Bouton de soumission */}
                <button
                  type="submit"
                  disabled={isLoading || projects.length === 0}
                  className={`w-full py-3 px-4 rounded-lg font-medium text-white transition-all ${isLoading || projects.length === 0 ? 'bg-purple-400 cursor-not-allowed' : 'bg-purple-600 hover:bg-purple-700 shadow-md hover:shadow-lg'}`}
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center">
                      <Spinner animation="border" size="sm" className="mr-2" />
                      En cours...
                    </span>
                  ) : (
                    "Créer le ticket"
                  )}
                </button>
              </form>
            ) : (
              <div className="space-y-6">
                {/* Confirmation de succès */}
                <div className="p-4 bg-green-100 border-l-4 border-green-500 text-green-700 rounded">
                  <h4 className="font-bold text-lg">Ticket enregistré avec succès !</h4>
                </div>
                
                {/* Récapitulatif */}
                <div className="border border-gray-200 rounded-lg p-6 bg-gray-50">
                  <h5 className="font-bold text-lg text-purple-700 mb-4">Détails du ticket</h5>
                  <div className="space-y-3">
                    <p><span className="font-medium">Description :</span> {ticket.description}</p>
                    <p><span className="font-medium">Date de création :</span> {ticket.creationDate}</p>
                    <p><span className="font-medium">Projet :</span> {selectedProjectDetails?.description || selectedProject}</p>
                  </div>
                </div>
                
                {/* Bouton pour créer un nouveau ticket */}
                <button
                  onClick={() => {
                    setTicket({
                      description: '',
                      creationDate: new Date().toISOString().split('T')[0],
                    });
                    setSelectedProject('');
                    setSubmitted(false);
                    setSuccessMessage('');
                    setError(null);
                  }}
                  className="w-full py-2 px-4 border border-purple-600 text-purple-600 hover:bg-purple-50 rounded-lg font-medium transition-colors"
                >
                  Créer un autre ticket
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateTicket;



