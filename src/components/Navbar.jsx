import React from 'react';

const Navbar = () => {
  return (
    <nav className="navbar" aria-label="Navegación principal">
      <div className="logo">
        <img src="https://via.placeholder.com/150x50?text=Little+Lemon" alt="Little Lemon Logo" />
      </div>
      <ul className="nav-links">
        <li><a href="#home">Inicio</a></li>
        <li><a href="#about">Nosotros</a></li>
        <li><a href="#menu">Menú</a></li>
        <li><a href="#booking">Reservas</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;