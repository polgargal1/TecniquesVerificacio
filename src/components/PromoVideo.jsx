import React from 'react';

function PromoVideo() {
  return (
    <section id="promo-video" className="video-container glass-panel" aria-labelledby="video-title">
      <h2 id="video-title" className="section-title">Tráiler del Podcast</h2>
      <p>Mira una breve introducción a nuestra nueva serie sobre Jordi Wild y Jeffrey Epstein.</p>
      
      {/* 
        Usando un video MP4 de muestra. En un escenario real, este sería el tráiler del podcast.
      */}
      <video 
        controls 
        preload="metadata" 
        poster="https://peach.blender.org/wp-content/uploads/title_anouncement.jpg"
        aria-label="Video promocional para el podcast de accesibilidad"
      >
        <source src="http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" type="video/mp4" />
        <track kind="subtitles" srcLang="es" label="Español" default src="/sample-subtitles.vtt" />
        Tu navegador no soporta la etiqueta de video.
      </video>
    </section>
  );
}

export default PromoVideo;
