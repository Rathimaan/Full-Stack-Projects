import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './CreateEvent.css';


const CreateEvent = () => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    materials: ''
  });

  const [eventList, setEventList] = useState([]);
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [showMessage, setShowMessage] = useState(false);
  const [responseMessage, setResponseMessage] = useState('');

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
  try {
    const res = await axios.get(`${process.env.REACT_APP_API_URL}/api/institution/events`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}` // Or however you're storing the token
      }
    });
    setEventList(res.data);
  } catch (err) {
    setShowError(true);
    setErrorMessage('Error fetching events');
  }
};

const handleChange = (e) => {
  setFormData((prev) => ({
    ...prev,
    [e.target.name]: e.target.value
  }));
};

const handleSubmit = async (e) => {
  e.preventDefault();
  const { name, description, materials } = formData;

  if (!name || !description || !materials) {
    setShowError(true);
    setErrorMessage('Please fill in all required fields.');
    return;
  }

  try {
    await axios.post(`${process.env.REACT_APP_API_URL}/api/institution/event`, formData, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}` // Add JWT here
      }
    });
    setShowMessage(true);
    setResponseMessage('Event created successfully!');
    setFormData({ name: '', description: '', materials: '' });
    fetchEvents();
  } catch (err) {
    setShowError(true);
    setErrorMessage('Failed to create event.');
  }
};


  return (
    <div className="container create-event-container mt-5">
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            type="text"
            className="form-control"
            placeholder="Name"
            required
          />
          {!formData.name && <div className="text-danger">Event name is required.</div>}
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <input
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            type="text"
            className="form-control"
            placeholder="Description"
            required
          />
          {!formData.description && <div className="text-danger">Event description is required.</div>}
        </div>

        <div className="form-group">
          <label htmlFor="materials">Materials</label>
          <input
            id="materials"
            name="materials"
            value={formData.materials}
            onChange={handleChange}
            type="text"
            className="form-control"
            placeholder="Materials"
            required
          />
          {!formData.materials && <div className="text-danger">Event materials are required.</div>}
        </div>

        <button type="submit" className="btn btn-primary mt-3">Submit</button>
      </form>

      {showError && <div className="alert alert-danger mt-3">{errorMessage}</div>}
      {showMessage && <div className="alert alert-success mt-3">{responseMessage}</div>}

      {eventList.length > 0 && (
        <div className="event-list mt-5">
          <h2>Resource information</h2>
          <ul className="list-group">
            {eventList.map((event, index) => (
              <li key={index} className="list-group-item">
                {event.name} - {event.materials} - {event.description}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default CreateEvent;
