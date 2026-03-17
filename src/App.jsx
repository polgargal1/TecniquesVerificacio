import React from 'react';
import Header from './components/Header';
import PodcastPlayer from './components/PodcastPlayer';
import PromoVideo from './components/PromoVideo';
import Transcript from './components/Transcript';

function App() {
  return (
    <div className="app-container">
      <a href="#main-content" className="skip-link">Saltar al contenido principal</a>
      
      <Header />

      <main id="main-content">
        <section className="hero">
          <h2>Desmitificando la Accesibilidad Web</h2>
          <p>Únete a nosotros mientras exploramos las herramientas, técnicas y la importancia de construir una web que funcione para todos.</p>
        </section>

        <div className="content-grid two-cols">
          <div>
            <PodcastPlayer />
            <PromoVideo />
          </div>
          <div>
            <Transcript />
          </div>
        </div>
      </main>

      <footer>
        <p>&copy; {new Date().getFullYear()} Podcast de Accesibilidad. Todos los derechos reservados.</p>
        <p><small>Este trabajo está bajo una Licencia Internacional Creative Commons Atribución 4.0.</small></p>
      </footer>
    </div>
  );
}

export default App;
