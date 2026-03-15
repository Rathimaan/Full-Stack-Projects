// src/pages/AboutUs.jsx
import React from 'react';
import Navbar from './pages/Navbar';
import Footer from './pages/Footer';
import './AboutUs.css';

const AboutUs = () => {
  return (
    <>
      <Navbar />
      <div className="about-container">
        <section className="about-intro">
          <h1>About EduEvent</h1>
          <p>
            EduEvent is a forward-thinking platform designed to simplify the planning, management, and execution of educational events. 
            Our goal is to bridge institutions, educators, and students through technology, empowering seamless communication and impactful experiences. 
            From conferences to workshops, EduEvent helps you organize, promote, and manage your academic events efficiently.
          </p>
        </section>

       <section className="vision-mission-container">
  <div className="box vision-box">
    <h2>Our Vision</h2>
    <ul>
      <li>Empower institutions through smart event automation.</li>
      <li>Build a globally connected education ecosystem.</li>
      <li>Enhance learning experiences via real-time collaboration.</li>
      <li>Be the go-to platform for managing academic events.</li>
      <li>Foster innovation in digital education infrastructure.</li>
    </ul>
  </div>

  <div className="box mission-box">
    <h2>Our Mission</h2>
    <ul>
      <li>Streamline event management for schools, colleges & universities.</li>
      <li>Offer role-based dashboards for admins, educators, and students.</li>
      <li>Ensure secure communication through modern tech (JWT, RBAC).</li>
      <li>Provide scalable and user-friendly digital tools.</li>
      <li>Promote equal access to educational opportunities via events.</li>
    </ul>
  </div>
</section>



        <section className="team-section">
          <h2>Meet Our Team</h2>
          <div className="team-members">
            <div className="member">
              <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Team Member 1" />
              <h3>Arjun Mehta</h3>
              <p>Frontend Developer</p>
            </div>
            <div className="member">
              <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Team Member 2" />
              <h3>Riya Sharma</h3>
              <p>Backend Developer</p>
            </div>
            <div className="member">
              <img src="https://randomuser.me/api/portraits/men/68.jpg" alt="Team Member 3" />
              <h3>Kunal Verma</h3>
              <p>UI/UX Designer</p>
            </div>
            <div className="member">
              <img src="https://randomuser.me/api/portraits/women/52.jpg" alt="Team Member 4" />
              <h3>Ananya Rao</h3>
              <p>Project Manager</p>
            </div>
          </div>
        </section>
      </div>
      <Footer className="footer" />
    </>
  );
};

export default AboutUs;
