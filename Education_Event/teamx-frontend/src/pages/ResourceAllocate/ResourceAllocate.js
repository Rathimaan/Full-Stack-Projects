import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './ResourceAllocate.css';

const ResourceAllocate = () => {
  const [formData, setFormData] = useState({
    eventId: '',
    resourceId: '',
    allocationDetails: ''
  });

  const [eventList, setEventList] = useState([]);
  const [resourceList, setResourceList] = useState([]);
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [showMessage, setShowMessage] = useState(false);
  const [responseMessage, setResponseMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const API_BASE = process.env.REACT_APP_API_URL || '';

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await axios.get(`${API_BASE}/api/institution/events`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        });
        setEventList(response.data);
      } catch (error) {
        setShowError(true);
        setErrorMessage('Error fetching events');
      }
    };

    const fetchResources = async () => {
      try {
        const response = await axios.get(`${API_BASE}/api/institution/resources`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        });
        setResourceList(response.data);
      } catch (error) {
        setShowError(true);
        setErrorMessage('Error fetching resources');
      }
    };

    fetchEvents();
    fetchResources();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setShowError(false);
    setShowMessage(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { eventId, resourceId, allocationDetails } = formData;
    if (!eventId || !resourceId || !allocationDetails) {
      setShowError(true);
      setErrorMessage('All fields are required');
      return;
    }

    setIsLoading(true);
    try {
      await axios.post(
        `${API_BASE}/api/institution/event/allocate-resources?eventId=${eventId}&resourceId=${resourceId}`,
        { allocationDetails },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );

      setShowMessage(true);
      setResponseMessage('Resource allocated successfully!');
      setFormData({ eventId: '', resourceId: '', allocationDetails: '' });
    } catch (error) {
      setShowError(true);
      setErrorMessage(error.response?.data?.message || 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="resource-allocate-container">
      <h2>Allocate Resources</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="eventId">Select Event:</label>
          <select
            name="eventId"
            value={formData.eventId}
            onChange={handleChange}
            required
          >
            <option value="">-- Select Event --</option>
            {eventList.map((event) => (
              <option key={event.id} value={event.id}>
                {event.name || event.title}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="resourceId">Select Resource:</label>
          <select
            name="resourceId"
            value={formData.resourceId}
            onChange={handleChange}
            required
          >
            <option value="">-- Select Resource --</option>
            {resourceList.map((res) => (
              <option key={res.id} value={res.id}>
                {res.description || res.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="allocationDetails">Allocation Details:</label>
          <textarea
            name="allocationDetails"
            rows="3"
            value={formData.allocationDetails}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" disabled={isLoading}>
          {isLoading ? 'Allocating...' : 'Allocate'}
        </button>
      </form>

      {showError && <div className="error-message">{errorMessage}</div>}
      {showMessage && <div className="success-message">{responseMessage}</div>}
    </div>
  );
};

export default ResourceAllocate;
