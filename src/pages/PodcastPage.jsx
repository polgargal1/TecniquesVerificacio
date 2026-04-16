import React, { useState } from 'react';
import PodcastPlayer from '../components/PodcastPlayer';
import PromoVideo from '../components/PromoVideo';
import Transcript from '../components/Transcript';

function PodcastPage() {
  const [currentTime, setCurrentTime] = useState(0);

  return (
    <div className="page-podcast">
      <header className="page-header">
        <h1>Contenido Multimedia Accesible</h1>
        <p>Explora nuestro podcast con transcripción en tiempo real y vídeos con subtítulos.</p>
        <div style={{ marginTop: '2rem', textAlign: 'center' }}>
          <img 
            src="/jordiwild1.avif" 
            alt="Jordi Wild en el estudio de The Wild Project" 
            style={{ maxWidth: '100%', borderRadius: '16px', boxShadow: '0 10px 25px rgba(0,0,0,0.3)' }}
          />
        </div>
      </header>

      <div className="content-grid two-cols">
        <section className="media-section">
          <PodcastPlayer onTimeUpdate={setCurrentTime} />
          <PromoVideo />
        </section>
        <section className="transcript-section">
          <Transcript currentTime={currentTime} />
        </section>
      </div>
    </div>
  );
}

export default PodcastPage;
