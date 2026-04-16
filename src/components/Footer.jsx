import React from 'react';

function Footer() {
  return (
    <footer className="glass-panel">
      <div className="footer-content">
        <p>&copy; {new Date().getFullYear()} PolGarGal - Práctica de Accesibilidad Web 2DAW</p>
        <p>Cumple con las pautas WCAG 2.2 Nivel AA</p>
      </div>
    </footer>
  );
}

export default Footer;
