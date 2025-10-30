import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1>Experience Culinary Excellence</h1>
        <p>Where Every Dish Tells a Story</p>
        <button className="hero-btn">Explore Menu</button>
      </div>
    </section>
  );
};

export default Hero;
