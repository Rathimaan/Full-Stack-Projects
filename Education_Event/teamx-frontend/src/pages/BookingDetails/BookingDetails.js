import React, { useState } from 'react';
import axios from 'axios';
import './BookingDetails.css';

const BookingDetails = () => {
  const [studentId, setStudentId] = useState('');
  const [bookingDetails, setBookingDetails] = useState([]);

  const fetchBookingDetails = async () => {
    if (!studentId.trim()) {
      alert('Please enter a Student ID.');
      return;
    }

    const token = localStorage.getItem('token');
    try {
      const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000';
      const response = await axios.get(
        `${apiUrl}/api/student/registration-status/${studentId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setBookingDetails(response.data || []);
    } catch (error) {
      console.error('Error fetching booking details:', error);
      setBookingDetails([]);
    }
  };

  return (
    <div className="container">
      <h2>Event Registration Status</h2>

      <div className="search-section">
        <label htmlFor="studentId">Student ID</label>
        <input
          type="text"
          id="studentId"
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
          placeholder="Enter Student ID"
        />
        <button onClick={fetchBookingDetails}>Search</button>
      </div>

      {bookingDetails.length > 0 && (
        <>
          <h3>Booking Information</h3>
          <table>
            <thead>
              <tr>
                <th>Sr#</th>
                <th>Status</th>
                <th>Event Details</th>
              </tr>
            </thead>
            <tbody>
              {bookingDetails.map((booking, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{booking.status || 'N/A'}</td>
                  <td>
                    <p><strong>Name:</strong> {booking.event?.name || 'N/A'}</p>
                    <p><strong>Description:</strong> {booking.event?.description || 'N/A'}</p>
                    <p><strong>Materials:</strong> {booking.event?.materials || 'N/A'}</p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}

      {bookingDetails.length === 0 && studentId && (
        <p>No booking details found.</p>
      )}
    </div>
  );
};

export default BookingDetails;
