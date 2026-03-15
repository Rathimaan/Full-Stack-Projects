// src/pages/Home.jsx
import React from 'react';
import Navbar from './Navbar';
import './LandingPage.css';
import landingImage from '../assets/landing-image.jpg';
import PastEvents from './PastEvents';
import Footer from './Footer';

const Home = () => {
  return (
<>
<Navbar/>
    <div className="landing-body">
      <div className="landing-content">
        <div className="landing-text">
          <h1>Welcome to EduEvent</h1>
          <p>
          EduEvent is your all-in-one platform for managing educational events seamlessly. Whether you're hosting a school fair, a professional workshop, or a nationwide conference — we streamline planning, registration, and communication across institutions, educators, and students.
          Our platform enables institutions to create and manage events, educators to engage and collaborate, and students to explore, register, and receive updates — all in one place. With a secure, scalable, and user-friendly interface, EduEvent transforms how academic events are coordinated
          Designed with security in mind, our system uses JWT authorization, role-based access, and dynamic resource allocation. With future-proof scalability and real-time data sync, EduEvent brings your educational ecosystem under one digital roof.
          </p>
        </div>
        <div className="landing-image">
          <img src={landingImage} alt="Landing Visual" height="40px"/>
        </div>

        <PastEvents />
        <Footer/>
      </div>
      
    </div>
    
    </>
  );
};

    


export default Home;
