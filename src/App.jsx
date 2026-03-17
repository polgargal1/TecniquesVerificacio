import React, { useState } from 'react';
import Header from './components/Header';
import PodcastPlayer from './components/PodcastPlayer';
import PromoVideo from './components/PromoVideo';
import Transcript from './components/Transcript';

function App() {
  const [currentTime, setCurrentTime] = useState(0);
  return (
    <div className="app-container">
      <a href="#main-content" className="skip-link">Saltar al contenido principal</a>
      
      <Header />

      <main id="main-content">
        <section className="hero">
          <h2>Podcast PolGarGal 2DAW</h2>
          <p>Este es mi podcast que he creado para la práctica de diseño, he cargado un archivo de un podcast de Jordi Wild hablando sobre Jeffrey Epstein y su relación con la ciudad de Barcelona</p>
          <img src="/public/jordiwild1.avif" alt="Imagen del podcast" />
        </section>

        <div className="content-grid two-cols">
          <div>
            <PodcastPlayer onTimeUpdate={setCurrentTime} />
            <PromoVideo />
          </div>
          <div>
            <Transcript currentTime={currentTime} />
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
