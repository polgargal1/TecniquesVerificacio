import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="page-home">
      <section className="hero glass-panel">
        <h1>Diseño de Interfaces Web Accesibles</h1>
        <p>Bienvenido a mi proyecto sobre accesibilidad web. Aquí exploramos cómo construir sitios que todos puedan usar, siguiendo los principios WCAG 2.2.</p>
        <div className="hero-actions">
          <Link to="/podcast" className="btn btn-primary">Ver Contenido</Link>
          <Link to="/contacto" className="btn btn-secondary">Contactar</Link>
        </div>
      </section>

      <section className="features-grid">
        <article className="feature-card glass-panel">
          <h2>Perceptible</h2>
          <p>La información y los componentes de la interfaz de usuario deben presentarse a los usuarios de manera que puedan percibirlos.</p>
        </article>
        <article className="feature-card glass-panel">
          <h2>Operable</h2>
          <p>Los componentes de la interfaz de usuario y la navegación deben ser operables por diferentes dispositivos, incluido el teclado.</p>
        </article>
        <article className="feature-card glass-panel">
          <h2>Comprensible</h2>
          <p>La información y el manejo de la interfaz de usuario deben ser comprensibles para todos.</p>
        </article>
        <article className="feature-card glass-panel">
          <h2>Robusto</h2>
          <p>El contenido debe ser lo suficientemente robusto como para ser interpretado por una gran variedad de agentes de usuario, incluidas las tecnologías de asistencia.</p>
        </article>
      </section>
    </div>
  );
}

export default Home;
