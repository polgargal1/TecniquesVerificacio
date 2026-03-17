import React from 'react';

function Header() {
  return (
    <header className="glass-panel">
      <h1>Podcast A11y</h1>
      <nav aria-label="Navegación Principal">
        <ul>
          <li><a href="#main-content">Inicio</a></li>
          <li><a href="#podcast-player">Escuchar</a></li>
          <li><a href="#transcript">Transcripción</a></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
