// Dashboard.js
import React, { useEffect, useState } from 'react';
import './Dashboard.css';
import authService from '../../services/authService';
import { useNavigate } from 'react-router-dom';

import {
  GetAllResources,
  GetAllevents,
  getAllEventAgenda,
  registerForEvent,
  getBookingDetails,
  updateEvent,
  
} from '../../services/apiService';

const Dashboard = () => {
  const [role, setRole] = useState('');
  const [events, setEvents] = useState([]);
  const [educatorEvents, setEducatorEvents] = useState([]);
  const [resources, setResources] = useState([]);
  const [eventStatus, setEventStatus] = useState([]);
  const [eventId, setEventId] = useState('');
  const [studentId, setStudentId] = useState('');
  const [searchStudentId, setSearchStudentId] = useState('');
  const [message, setMessage] = useState('');

  const navigate = useNavigate();

  useEffect(() => {
    const init = async () => {
      try {
        const userRole = authService.getRole();
        setRole(userRole);

        if (userRole === 'institution') {
          await Promise.all([fetchEvents(), fetchResources()]);
        } else if (userRole === 'educator') {
          await fetchEducatorEvents();
        }
      } catch (err) {
        console.error('Error initializing dashboard:', err);
      }
    };

    init();
  }, []);

  const fetchEvents = async () => {
    try {
      const res = await GetAllevents();
      setEvents(res.data || []);
    } catch (err) {
      console.error('Error fetching events:', err);
      setEvents([]);
    }
  };

  const fetchEducatorEvents = async () => {
    try {
      const res = await getAllEventAgenda();
      setEducatorEvents(res.data || []);
    } catch (err) {
      console.error('Error fetching educator events:', err);
      setEducatorEvents([]);
    }
  };

  const fetchResources = async () => {
    try {
      const res = await GetAllResources();
      setResources(res.data || []);
    } catch (err) {
      console.error('Error fetching resources:', err);
    }
  };

  const handleRegister = async () => {
    if (!eventId || !studentId) {
      setMessage('Please enter both Event ID and Student ID.');
      return;
    }

    try {
      await registerForEvent(eventId, { studentId, status: 'registered' });
      setMessage('Registration successful!');
      setEventId('');
      setStudentId('');
    } catch (err) {
      console.error('Error during registration:', err);
      setMessage('Error registering for event');
    }
  };

  const handleSearchStatus = async () => {
    if (!searchStudentId) {
      setMessage('Please enter a Student ID.');
      return;
    }

    try {
      const res = await getBookingDetails(searchStudentId);
      setEventStatus(res.data || []);
    } catch (err) {
      console.error('Error fetching registration status:', err);
      setMessage('Error fetching event registration status.');
    }
  };

  const handleInputChange = (index, field, value) => {
    const updated = [...educatorEvents];
    updated[index][field] = value;
    setEducatorEvents(updated);
  };

  const handleUpdate = async (event) => {
    const updatedDetails = {
      name: event.name,
      description: event.description,
      materials: event.materials,
    };

    try {
      await updateEvent(event.id, updatedDetails);
      setMessage('Event updated successfully!');
      fetchEducatorEvents();
    } catch (err) {
      console.error('Error updating event:', err);
      setMessage('Error updating event');
    }
  };

  

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <nav className="navbar">
        <ul>
          {role === 'student' && (
            <>
              <li><a href="/booking-details">View Booking Status</a></li>
              <li><a href="/register-for-event">Register for Event</a></li>
              <li><button onClick={handleLogout} className="link-style">Logout</button></li>
            </>
          )}
          {role === 'educator' && (
            <>
              <li><a href="/dashboard">View Events</a></li>
              <li><button onClick={handleLogout} className="link-style">Logout</button></li>
            </>
          )}
          {role === 'institution' && (
            <>
              <li><a href="/create-event">Create Event</a></li>
              <li><a href="/add-resource">Add Resource</a></li>
              <li><a href="/resource-allocate">Allocate Resource</a></li>
              <li><button onClick={handleLogout} className="link-style">Logout</button></li>
            </>
          )}
        </ul>
      </nav>

      {/* STUDENT VIEW */}
      {role === 'student' && (
        <>
          <section className="card">
            <h2>Registration for Event</h2>
            <input
              type="text"
              placeholder="Enter Event ID"
              value={eventId}
              onChange={(e) => setEventId(e.target.value)}
            />
            <input
              type="text"
              placeholder="Enter Student ID"
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
            />
            <button onClick={handleRegister}>Submit</button>
            {message && <p>{message}</p>}
          </section>

          <section className="card">
            <h2>Event Registration Status</h2>
            <input
              type="text"
              placeholder="Enter Student ID"
              value={searchStudentId}
              onChange={(e) => setSearchStudentId(e.target.value)}
            />
            <button onClick={handleSearchStatus}>Search</button>

            {eventStatus.length > 0 && (
              <table>
                <thead>
                  <tr>
                    <th>Event ID</th>
                    <th>Student ID</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {eventStatus.map((status, idx) => (
                    <tr key={idx}>
                      <td>{status.event?.id}</td>
                      <td>{status.studentId}</td>
                      <td>
                        {status.status || 'N/A'}
                        {status.status === 'Registered'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>
        </>
      )}

      {/* EDUCATOR VIEW */}
      {role === 'educator' && (
        <section className="card">
          <h2>Manage Events</h2>
          {message && <p>{message}</p>}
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
              {educatorEvents.map((event, index) => (
                <tr key={event.id}>
                  <td>{index + 1}</td>
                  <td>
                    <input
                      type="text"
                      value={event.name}
                      onChange={(e) =>
                        handleInputChange(index, 'name', e.target.value)
                      }
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      value={event.description}
                      onChange={(e) =>
                        handleInputChange(index, 'description', e.target.value)
                      }
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      value={event.materials}
                      onChange={(e) =>
                        handleInputChange(index, 'materials', e.target.value)
                      }
                    />
                  </td>
                  <td>
                    <button onClick={() => handleUpdate(event)}>Update</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {/* INSTITUTION VIEW */}
      {role === 'institution' && (
        <>
          <section className="card">
            <h2>All Events</h2>
            <table>
              <thead>
                <tr>
                  <th>Sr</th>
                  <th>Name</th>
                  <th>Description</th>
                  <th>Material</th>
                </tr>
              </thead>
              <tbody>
                {events.map((event, index) => (
                  <tr key={event.id}>
                    <td>{index + 1}</td>
                    <td>{event.name}</td>
                    <td>{event.description}</td>
                    <td>{event.materials}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section className="card">
            <h2>All Resources</h2>
            <table>
              <thead>
                <tr>
                  <th>Description</th>
                  <th>Type</th>
                  <th>Availability</th>
                </tr>
              </thead>
              <tbody>
                {resources.map((resource, index) => (
                  <tr key={index}>
                    <td>{resource.description}</td>
                    <td>{resource.resourceType}</td>
                    <td>{resource.availability}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </>
      )}
    </div>
  );
};

export default Dashboard;
