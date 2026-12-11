import React, { useState } from 'react';
import axios from 'axios';
import './RegisterForEvents.css';

const RegisterForEvent = () => {
  const [eventId, setEventId] = useState('');
  const [studentId, setStudentId] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!eventId.trim() || !studentId.trim()) {
      setErrorMessage('Event ID and Student ID are required.');
      setSuccessMessage('');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setErrorMessage('You must be logged in to register.');
        return;
      }

      const payload = {
        student: {
          id: parseInt(studentId),
        },
      };

      const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000';
      const response = await axios.post(
        `${apiUrl}/api/student/register/${eventId}`,
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      setSuccessMessage(`Registered successfully for event ID ${eventId}!`);
      setErrorMessage('');
      setEventId('');
      setStudentId('');
    } catch (error) {
      if (error.response && error.response.status === 403) {
        setErrorMessage('Forbidden: You must be logged in as a student.');
      } else if (error.response && error.response.status === 404) {
        setErrorMessage('Event or student not found.');
      } else {
        setErrorMessage('Registration failed. Please try again later.');
      }

      setSuccessMessage('');
      console.error('Registration error:', error);
    }
  };

  return (
    <div className="container">
      <h2>Register for an Event</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="eventId">Event ID:</label>
          <input
            type="text"
            id="eventId"
            value={eventId}
            onChange={(e) => setEventId(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="studentId">Student ID:</label>
          <input
            type="text"
            id="studentId"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            required
          />
        </div>

        <button type="submit">Register</button>
      </form>

      {successMessage && <p className="success-message">{successMessage}</p>}
      {errorMessage && <p className="error-message">{errorMessage}</p>}
    </div>
  );
};

export default RegisterForEvent;
