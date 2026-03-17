import React from 'react';

function Transcript() {
  return (
    <section id="transcript" className="transcript-container glass-panel" aria-labelledby="transcript-title">
      <h2 id="transcript-title" className="section-title">Transcripción del Episodio</h2>
      <div className="transcript-content" tabIndex="0" aria-label="Contenido de la transcripción deslizable">
        <p><span className="speaker">Presentador:</span> Bienvenidos al Podcast de A11y. Hoy hablamos de HTML semántico y por qué es tan importante.</p>
        <p><span className="speaker">Invitado:</span> Gracias por invitarme. HTML semántico es la base de una página web accesible. Da un significado estructural a las tecnologías de asistencia como los lectores de pantalla.</p>
        <p><span className="speaker">Presentador:</span> Exacto. Al usar una etiqueta `&lt;button&gt;` en vez de un `&lt;div&gt;` con un evento onclick, obtenemos enfoque desde el teclado y activación por tecla 'Enter' gratuitamente.</p>
        <p><span className="speaker">Invitado:</span> ¡Sí! Y al utilizar niveles de encabezado correctos se ayuda a los usuarios a navegar por la página con eficiencia. Se trata de un índice básico del contenido.</p>
        <p><span className="speaker">Presentador:</span> ¿Qué pasa con los archivos multimedia? Tal y como estamos haciendo hoy aquí, proveer una transcripción para audio y subtítulos para un vídeo es lo más importante.</p>
        <p><span className="speaker">Invitado:</span> Absolutamente. Las transcripciones no son únicamente para gente sorda, son beneficiosas para todos; incluyendo personas en zonas ruidosas, y aquellos a los que les gusta leer.</p>
        <p><span className="speaker">Presentador:</span> Ese es un gran punto a tratar. Y el hecho de incrustar esto directamente aquí en la interfaz como estamos haciendo ahora, fomenta la mejor experiencia para todos.</p>
        <p><span className="speaker">Invitado:</span> Incorporar la transcripción al lado del reproductor es un excelente diseño a la hora de trabajar con sitios web. Los usuarios pueden utilizar fácilmente nuestras herramientas.</p>
      </div>
    </section>
  );
}

export default Transcript;
