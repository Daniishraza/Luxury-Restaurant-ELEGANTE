import React from 'react';
import './Gallery.css';

const Gallery = () => {
  const images = [
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600',
    'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=600',
    'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600',
    'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600',
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600',
    'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=600'
  ];

  return (
    <section className="gallery" id="gallery">
      <div className="gallery-header">
        <h2>Gallery</h2>
        <div className="divider"></div>
      </div>
      <div className="gallery-grid">
        {images.map((img, index) => (
          <div className="gallery-item" key={index}>
            <img src={img} alt={`Gallery ${index + 1}`} />
            <div className="gallery-overlay"></div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
