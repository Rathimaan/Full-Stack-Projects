import React from 'react';
import './Footer.css';


const Footer = () => {
  return (
    <footer className="footer">
      <p>© 2025 EduEvent. All rights reserved.</p>
      <div className="social-icons">
        <a href="https://www.google.com" target="_blank" rel="noopener noreferrer">
          <img src="https://www.citypng.com/public/uploads/preview/google-logo-icon-gsuite-hd-701751694791470gzbayltphh.png" className='google' alt="Google" />
        </a>
        <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
          <img src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png" alt="Instagram" />
        </a>
        <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">
          <img src="https://upload.wikimedia.org/wikipedia/commons/1/16/Facebook-icon-1.png" alt="Facebook" />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
