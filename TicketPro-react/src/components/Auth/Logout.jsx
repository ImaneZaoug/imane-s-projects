import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Logout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const logout = async () => {
      try {
        const token = localStorage.getItem('token');
        await axios.post('http://localhost:8000/api/logout', {}, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        localStorage.removeItem('token');
        navigate('/login');
      } catch (error) {
        console.error('Erreur lors de la déconnexion :', error);
        localStorage.removeItem('token'); // en cas d'erreur, on nettoie quand même
        navigate('/login');
      }
    };

    logout();
  }, [navigate]);

  return null;
};

export default Logout;
