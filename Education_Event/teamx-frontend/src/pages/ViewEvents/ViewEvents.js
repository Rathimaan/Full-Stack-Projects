import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './ViewEvents.css';

const ViewEvents = () => {
  const [educatorEvents, setEducatorEvents] = useState([]);
  const [formData, setFormData] = useState({ name: '', description: '', materials: '' });
  const [currentEvent, setCurrentEvent] = useState(null);
  const [updateMode, setUpdateMode] = useState(false);
  const [message, setMessage] = useState('');
  const [role, setRole] = useState('');

  // Simulated AuthService logic
  const getRole = () => {
    // Replace this with real auth logic
    return localStorage.getItem('userRole') || 'educator';
  };

  useEffect(() => {
    const userRole = getRole();
    setRole(userRole);
    fetchEvents(userRole);
  }, []);

  const fetchEvents = async (role) => {
    try {
      if (role === 'institution') {
        const res = await axios.get('/api/events'); // replace with your actual endpoint
        setEducatorEvents(res.data);
      } else {
        const res = await axios.get('/api/educator/events'); // adjust based on backend
        setEducatorEvents(res.data);
      }
    } catch (err) {
      console.error('Error fetching events:', err);
      setEducatorEvents([]);
    }
  };

  const handleUpdateClick = (event) => {
    setFormData({
      name: event.name,
      description: event.description,
      materials: event.materials
    });
    setCurrentEvent(event);
    setUpdateMode(true);
    setMessage('');
  };

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.description || !formData.materials) {
      setMessage('All fields are required.');
      return;
    }

    try {
      await axios.put(`/api/events/${currentEvent.id}`, formData); // adjust endpoint
      setMessage('Event updated successfully');
      fetchEvents(role);
      setUpdateMode(false);
    } catch (err) {
      setMessage('Error updating event');
    }
  };

  return (
    <div className="container">
      <section className="card">
        <h2>Manage Events</h2>
        <h3>{message}</h3>
        <table>
          <thead>
            <tr>
              <th>Sr</th>
              <th>Name</th>
              <th>Description</th>
              <th>Material</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {educatorEvents.map((event, i) => (
              <tr key={event.id}>
                <td>{i + 1}</td>
                <td>{event.name}</td>
                <td>{event.description}</td>
                <td>{event.materials}</td>
                <td>
                  <button onClick={() => handleUpdateClick(event)}>Update</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {updateMode && (
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Event Name:</label>
            <input
              id="name"
              name="name"
              className="form-control"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description:</label>
            <input
              id="description"
              name="description"
              className="form-control"
              value={formData.description}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="materials">Materials:</label>
            <input
              id="materials"
              name="materials"
              className="form-control"
              value={formData.materials}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={!formData.name || !formData.description || !formData.materials}>
            Submit
          </button>
          <hr />
        </form>
      )}
    </div>
  );
};

export default ViewEvents;
