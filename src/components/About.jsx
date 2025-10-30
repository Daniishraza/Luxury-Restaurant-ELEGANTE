import React from 'react';
import './About.css';

const About = () => {
  return (
    <section className="about" id="about">
      <div className="about-container">
        <div className="about-image">
          <img src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=800" alt="Chef" />
        </div>
        <div className="about-content">
          <h2>Our Story</h2>
          <div className="divider"></div>
          <p>
            For over two decades, Elegante has been redefining fine dining with 
            innovative cuisine that celebrates both tradition and creativity. Our 
            award-winning chefs craft each dish with precision and passion.
          </p>
          <p>
            We source only the finest ingredients from local farmers and 
            international suppliers, ensuring every meal is an unforgettable 
            experience.
          </p>
          <button className="about-btn">Meet Our Team</button>
        </div>
      </div>
    </section>
  );
};

export default About;
