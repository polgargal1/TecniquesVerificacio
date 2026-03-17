import React, { useRef } from 'react';

function PodcastPlayer() {
  const audioRef = useRef(null);

  const handlePlay = () => audioRef.current?.play();
  const handlePause = () => audioRef.current?.pause();

  return (
    <section id="podcast-player" className="player-container glass-panel" aria-labelledby="player-title">
      <h2 id="player-title" className="section-title">Último Episodio: Desmitificando la Accesibilidad Web</h2>
      <p>En este episodio, discutimos los principios básicos de WCAG, HTML semántico y cómo construir experiencias digitales inclusivas.</p>
      
      {/* 
        Usando un MP3 de muestra. En un escenario real, este sería el archivo de podcast real. 
        Precargar metadatos ayuda con el rendimiento.
      */}
      <audio 
        ref={audioRef} 
        controls 
        preload="metadata"
        title="Podcast de Accesibilidad Web Episodio 1"
      >
        <source src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" type="audio/mpeg" />
        Tu navegador no soporta el elemento de audio.
      </audio>

      <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>
        <button 
          onClick={handlePlay} 
          style={{ padding: '0.5rem 1rem', background: 'var(--primary)', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
          aria-label="Reproducir podcast"
        >
          Reproducir (Personalizado)
        </button>
        <button 
          onClick={handlePause}
          style={{ padding: '0.5rem 1rem', background: 'var(--secondary)', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
          aria-label="Pausar podcast"
        >
          Pausar (Personalizado)
        </button>
      </div>
    </section>
  );
}

export default PodcastPlayer;
