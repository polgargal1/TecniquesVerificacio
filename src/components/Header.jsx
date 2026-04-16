import React from 'react';
import { NavLink } from 'react-router-dom';

function Header() {
  return (
    <header className="glass-panel">
      <h1>PolGarGal Accessibility</h1>
      <nav aria-label="Navegación Principal">
        <ul>
          <li><NavLink to="/" end>Inicio</NavLink></li>
          <li><NavLink to="/podcast">Podcast</NavLink></li>
          <li><NavLink to="/contacto">Contacto</NavLink></li>
          <li><NavLink to="/auditoria">Auditoría</NavLink></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
