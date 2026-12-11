import axios from 'axios';
import authService from './authService'; // make sure the path is correct

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

// Create an axios instance
const api = axios.create({
  baseURL: API_URL, // Optional: Add your backend base URL here
});

// Add a request interceptor to attach the token
api.interceptors.request.use((config) => {
  const token = authService.getToken();
  console.log('Token used in request:', token);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});


// API methods using the axios instance with auth

export const GetAllResources = () => {
  return api.get('/api/institution/resources');
};

// ✅ Clear and correct night added
export const GetAllevents = () => {
  return api.get('/api/institution/events');
};


export const getAllEventAgenda = () => {
  return api.get('/api/educator/events');
};

export const registerForEvent = (eventId, data) => {
  return api.post(`/api/student/register/${eventId}`, data);
};

export const getBookingDetails = (studentId) => {
  return api.get(`/api/student/registration-status/${studentId}`);
};


export const updateEvent = (eventId, eventData) => {
  return api.put(`/api/educator/events/${eventId}`, eventData);
};

export const cancelRegistration = (registrationId) => {
  const token = localStorage.getItem('token');
  return axios.put(
    `${API_URL}/api/student/cancel/${registrationId}`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};
