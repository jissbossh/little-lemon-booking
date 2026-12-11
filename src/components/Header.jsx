import React from 'react';

const Header = () => {
  return (
    <header className="hero" id="home">
      <div className="hero-content">
        <h1>Little Lemon</h1>
        <h2>Chicago</h2>
        <p>Disfruta de una experiencia culinaria mediterránea auténtica en el corazón de la ciudad.</p>
        <a href="#booking" className="btn-primary" aria-label="Ir a la sección de reservas">Reservar una mesa</a>
      </div>
    </header>
  );
};

export default Header;