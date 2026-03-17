import React, { useRef } from 'react';

function PodcastPlayer({ onTimeUpdate }) {
  const audioRef = useRef(null);

  const handlePlay = () => audioRef.current?.play();
  const handlePause = () => audioRef.current?.pause();

  const handleTimeUpdate = (e) => {
    if (onTimeUpdate) {
      onTimeUpdate(e.target.currentTime);
    }
  };

  return (
    <section id="podcast-player" className="player-container glass-panel" aria-labelledby="player-title">
      <h2 id="player-title" className="section-title">Último Episodio: Jeffrey Epstein y su red de chicas en Barcelona</h2>
      <p>En este episodio, discutimos y exponemos las últimas noticias sobre Jeffrey Epstein, hablamos sobre su recién descubrimiento de una red de chicas menores que manejaba en la ciudad de Barcelona.</p>
      
      {/* 
        Usando un MP3 de muestra. En un escenario real, este sería el archivo de podcast real. 
        Precargar metadatos ayuda con el rendimiento.
      */}
      <audio 
        ref={audioRef} 
        controls 
        preload="metadata"
        title="Podcast de Accesibilidad Web Episodio 1"
        onTimeUpdate={handleTimeUpdate}
      >
        <source src="/mi-podcast.mp3" type="audio/mpeg" />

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
