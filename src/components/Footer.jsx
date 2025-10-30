import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>ELEGANTE</h3>
          <p>Premium Fine Dining Experience</p>
        </div>
        <div className="footer-section">
          <h4>Contact</h4>
          <p>📍 123 Luxury Street, Delhi</p>
          <p>📞 +91 98765 43210</p>
          <p>✉️ info@elegante.com</p>
        </div>
        <div className="footer-section">
          <h4>Hours</h4>
          <p>Monday - Friday: 12PM - 11PM</p>
          <p>Saturday - Sunday: 11AM - 12AM</p>
        </div>
        <div className="footer-section">
          <h4>Follow Us</h4>
          <div className="social-links">
            <a href="#facebook" aria-label="Facebook">Facebook</a>
            <a href="#instagram" aria-label="Instagram">Instagram</a>
            <a href="#twitter" aria-label="Twitter">Twitter</a>
            <a href="https://github.com/Daniishraza" target="_blank" rel="noopener noreferrer" aria-label="GitHub">GitHub</a>
            <a href="https://www.linkedin.com/in/danish-r-b3375723b" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">LinkedIn</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2025 Elegante Restaurant. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
