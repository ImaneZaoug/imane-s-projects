import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const ProjectsList = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true); // pour afficher un état de chargement
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const axiosConfig = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const fetchProjects = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/projects', axiosConfig);
      console.log("✅ Données récupérées :", response.data); // DEBUG
      setProjects(response.data);
    } catch (error) {
      console.error('❌ Erreur lors du chargement des projets:', error);
      alert("Erreur lors du chargement des projets.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchProjects();
    } else {
      console.warn("⚠️ Aucun token trouvé. Redirection...");
      navigate('/login'); // ou afficher un message
    }
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Voulez-vous vraiment supprimer ce projet ?")) {
      try {
        await axios.delete(`http://localhost:8000/api/projects/${id}`, axiosConfig);
        fetchProjects(); // rafraîchir la liste
      } catch (error) {
        console.error("❌ Erreur lors de la suppression du projet:", error);
        alert("Échec de la suppression du projet.");
      }
    }
  };

  if (loading) {
    return <p className="text-gray-500 p-4">Chargement des projets...</p>;
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">📁 Liste des Projets</h1>
        <button
          onClick={() => navigate('/projects/add')}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          + Ajouter Projet
        </button>
      </div>

      {projects.length === 0 ? (
        <p className="text-gray-600">Aucun projet trouvé.</p>
      ) : (
        <div className="space-y-4">
          {projects.map(project => (
            <div key={project.id} className="bg-white p-4 rounded-lg shadow flex justify-between items-center">
              <div>
                <h2 className="text-lg font-semibold text-gray-800">{project.title}</h2>
                <p className="text-gray-600">{project.description}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => navigate(`/projects/edit/${project.id}`)}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
                >
                  ✏️ Modifier
                </button>
                <button
                  onClick={() => handleDelete(project.id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                >
                  🗑️ Supprimer
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProjectsList;
