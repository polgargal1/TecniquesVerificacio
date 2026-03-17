import React, { useEffect, useRef } from 'react';

// Guion de ejemplo adaptado al tema. Los tiempos start/end están en segundos.
// Para sincronizar el podcast real, deberás ajustar estos tiempos.
const transcriptData = [
  { id: 1, speaker: "Presentador", text: "Bienvenidos al último episodio de nuestro podcast.", start: 0, end: 5 },
  { id: 2, speaker: "Invitado", text: "Hoy vamos a hablar sobre Jeffrey Epstein y su red de chicas en Barcelona.", start: 5, end: 12 },
  { id: 3, speaker: "Presentador", text: "Así es. Recientemente han surgido nuevas informaciones que apuntan a que manejaba operaciones en la ciudad condal.", start: 12, end: 20 },
  { id: 4, speaker: "Invitado", text: "Es un tema muy oscuro. Las investigaciones revelan que utilizaba contactos locales para establecer su red.", start: 20, end: 28 },
  { id: 5, speaker: "Presentador", text: "¿Cuáles son las principales pruebas que apuntan a esta conexión con Barcelona?", start: 28, end: 35 },
  { id: 6, speaker: "Invitado", text: "Se han encontrado registros de vuelos y testimonios que sitúan a varias personas clave en la ciudad durante fechas específicas.", start: 35, end: 45 },
  { id: 7, speaker: "Presentador", text: "Impresionante. Seguiremos analizando estos documentos a medida que salgan a la luz.", start: 45, end: 55 },
  { id: 8, speaker: "Invitado", text: "Sin duda. Es vital exponer la verdad y entender el alcance global de esta red.", start: 55, end: 65 }
];

function Transcript({ currentTime = 0 }) {
  const containerRef = useRef(null);
  const activeParagraphRef = useRef(null);

  // Efecto para hacer auto-scroll a la línea activa
  useEffect(() => {
    if (activeParagraphRef.current && containerRef.current) {
      activeParagraphRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  }, [currentTime]);

  return (
    <section id="transcript" className="transcript-container glass-panel" aria-labelledby="transcript-title">
      <h2 id="transcript-title" className="section-title">Transcripción en Tiempo Real</h2>
      <div className="transcript-content" tabIndex="0" aria-label="Contenido de la transcripción deslizable" ref={containerRef}>
        {transcriptData.map((line) => {
          // Determina si esta línea está siendo hablada en el segundo actual del audio
          const isActive = currentTime >= line.start && currentTime < line.end;
          
          return (
            <p 
              key={line.id} 
              ref={isActive ? activeParagraphRef : null}
              className={`transcript-line ${isActive ? 'active' : ''}`}
            >
              <span className="speaker">{line.speaker}:</span> {line.text}
            </p>
          );
        })}
      </div>
    </section>
  );
}

export default Transcript;
