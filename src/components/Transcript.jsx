import React, { useEffect, useRef, useState } from 'react';

// Helper function to parse VTT time strip (00:00:14.530) to seconds
const parseVttTime = (timeStr) => {
  const parts = timeStr.trim().split(':');
  if (parts.length === 3) {
    const hours = parseFloat(parts[0]);
    const mins = parseFloat(parts[1]);
    const secs = parseFloat(parts[2]);
    return (hours * 3600) + (mins * 60) + secs;
  }
  return 0;
};

function Transcript({ currentTime = 0 }) {
  const [transcriptData, setTranscriptData] = useState([]);
  const containerRef = useRef(null);
  const activeParagraphRef = useRef(null);

  // Fetch and parse the VTT file on mount
  useEffect(() => {
    fetch('/videoplayback.vtt')
      .then(res => res.text())
      .then(text => {
        const lines = text.split('\n');
        const parsedData = [];
        let currentItem = null;

        for (let i = 0; i < lines.length; i++) {
          const line = lines[i].trim();
          
          if (line.includes('-->')) {
            const times = line.split('-->');
            currentItem = {
              id: parsedData.length + 1,
              start: parseVttTime(times[0]),
              end: parseVttTime(times[1]),
              text: ''
            };
          } else if (line !== '' && line !== 'WEBVTT' && isNaN(line) && currentItem) {
            // It's a text line belonging to the current timestamp
            currentItem.text += (currentItem.text ? ' ' : '') + line;
          } else if (line === '' && currentItem) {
            // Empty line means end of the current cue
            // Assign speakers arbitrarily for demo purposes or clean up text
            // In a real VTT with speakers like `<v Presentador>`, we'd parse it here
            const speaker = currentItem.id % 2 === 0 ? 'Invitado' : 'Presentador';
            
            // Clean up TurboScribe watermark if present
            let cleanText = currentItem.text;
            if (cleanText.includes('TurboScribe')) {
               cleanText = cleanText.replace(/\(Transcrito por TurboScribe.*?mensaje\.\)/, '').trim();
            }

            parsedData.push({
              ...currentItem,
              speaker,
              text: cleanText
            });
            currentItem = null;
          }
        }
        
        // Push the last item if the file doesn't end with a newline
        if (currentItem && currentItem.text) {
          parsedData.push({
            ...currentItem,
            speaker: currentItem.id % 2 === 0 ? 'Invitado' : 'Presentador'
          });
        }

        setTranscriptData(parsedData);
      })
      .catch(err => console.error("Error loading VTT:", err));
  }, []);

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
        {transcriptData.length === 0 ? (
          <p>Cargando transcripción...</p>
        ) : (
          transcriptData.map((line) => {
            // Determina si esta línea está siendo hablada en el segundo actual del audio
            const isActive = currentTime >= line.start && currentTime < line.end;
            
            // Ignore empty lines
            if (!line.text) return null;

            return (
              <p 
                key={line.id} 
                ref={isActive ? activeParagraphRef : null}
                className={`transcript-line ${isActive ? 'active' : ''}`}
              >
                <span className="speaker">{line.speaker}:</span> {line.text}
              </p>
            );
          })
        )}
      </div>
    </section>
  );
}

export default Transcript;
