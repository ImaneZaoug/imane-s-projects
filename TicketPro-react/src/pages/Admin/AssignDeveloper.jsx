import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AssignDeveloper = ({ ticketId, currentDeveloper, onSuccess }) => {
  const [developers, setDevelopers] = useState([]);
  const [selectedDeveloper, setSelectedDeveloper] = useState(currentDeveloper || '');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchDevelopers = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get('http://localhost:8000/api/users?role=developpeur', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setDevelopers(response.data);
      } catch (error) {
        console.error('Error fetching developers:', error);
      }
    };

    fetchDevelopers();
  }, []);

  const handleAssign = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      await axios.patch(
        `http://localhost:8000/api/tickets/${ticketId}/assign`,
        { user_id: selectedDeveloper },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      onSuccess();
    } catch (error) {
      console.error('Assignment failed:', error);
      alert('Assignment failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center space-x-2">
      <select
        value={selectedDeveloper}
        onChange={(e) => setSelectedDeveloper(e.target.value)}
        className="border rounded px-2 py-1 text-sm"
        disabled={loading}
      >
        <option value="">Select developer</option>
        {developers.map(dev => (
          <option key={dev.id} value={dev.id}>
            {dev.name} ({dev.email})
          </option>
        ))}
      </select>
      <button
        onClick={handleAssign}
        disabled={!selectedDeveloper || loading}
        className={`px-3 py-1 text-sm rounded ${loading ? 'bg-gray-300' : 'bg-blue-500 text-white'}`}
      >
        {loading ? 'Assigning...' : 'Assign'}
      </button>
    </div>
  );
};

export default AssignDeveloper;