// src/pages/ContactUs.jsx
import React from 'react';
import Navbar from '../pages/Navbar';
import Footer from '../pages/Footer';
import './ContactUs.css';

const ContactUs = () => {
  return (
    <>
      <Navbar />
      <div className="contact-container">
        <div className="contact-info">
          <h2>Contact Information</h2>
          <p><strong>Email:</strong> support@eduevent.com</p>
          <p><strong>Phone:</strong> +1 (123) 456-7890</p>
          <p><strong>Address:</strong> 123 Academic Street, EduCity, 45678</p>
        </div>

        <div className="contact-form">
          <h2>Send Us a Message</h2>
          <form onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="name">Name</label>
            <input type="text" id="name" placeholder="Your Name" required />

            <label htmlFor="email">Email</label>
            <input type="email" id="email" placeholder="Your Email" required />

            <label htmlFor="message">Message</label>
            <textarea id="message" rows="5" placeholder="Your Message..." required></textarea>

            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ContactUs;
