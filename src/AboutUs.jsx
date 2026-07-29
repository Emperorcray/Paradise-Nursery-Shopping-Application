import React from 'react';
import './App.css';

function AboutUs({ onClose }) {
  return (
    <div className="about-overlay" onClick={onClose}>
      <div className="about-modal" onClick={(e) => e.stopPropagation()}>
        <button className="about-close" onClick={onClose} aria-label="Close">
          &times;
        </button>
        <h2>About Paradise Nursery</h2>
        <p>
          Paradise Nursery was founded with a simple mission: to bring the
          calming, restorative power of houseplants into every home. What
          began as a small family greenhouse has grown into a curated online
          shop specializing in aromatic, air-purifying, and medicinal plants
          that are as beautiful as they are beneficial.
        </p>
        <p>
          Every plant we sell is hand-selected and nurtured with care before
          it ever reaches your doorstep. Our team of horticulturists is
          passionate about helping customers find the perfect green companion
          for their space, whether it's a sunny windowsill or a low-light
          corner of an apartment.
        </p>
        <p>
          We believe that a home filled with plants is a home filled with
          life. Thank you for shopping with us and helping create a little
          more paradise, one plant at a time.
        </p>
      </div>
    </div>
  );
}

export default AboutUs;
