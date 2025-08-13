// import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Login from './pages/Login/Login';
import Registration from './pages/Registration/Registration';
import Dashboard from './pages/Dashboard/Dashboard';
import CreateEvent from './pages/CreateEvent/CreateEvent';
import AddResource from './pages/AddResource/AddResource';
import ResourceAllocate from './pages/ResourceAllocate/ResourceAllocate';
import ViewEvents from './pages/ViewEvents/ViewEvents';
import BookingDetails from './pages/BookingDetails/BookingDetails';
import RegisterForEvent from './pages/RegisterForEvents/RegisterForEvent';
import LandingPage from './pages/LandingPage';
import About from './AboutUs'
import Contact from './pages/ContactUs';

const AppRouter = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Registration />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/create-event" element={<CreateEvent />} />
        <Route path="/add-resource" element={<AddResource />} />
        <Route path="/resource-allocate" element={<ResourceAllocate />} />
        <Route path="/view-events" element={<ViewEvents />} />
        <Route path="/booking-details" element={<BookingDetails />} />
        <Route path="/register-for-event" element={<RegisterForEvent />} />
      </Routes>
    </Router>
  );
};

export default AppRouter;
