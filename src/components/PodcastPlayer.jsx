import React, { useRef } from 'react';

function PodcastPlayer() {
  const audioRef = useRef(null);

  const handlePlay = () => audioRef.current?.play();
  const handlePause = () => audioRef.current?.pause();

  return (
    <section id="podcast-player" className="player-container glass-panel" aria-labelledby="player-title">
      <h2 id="player-title" className="section-title">Latest Episode: Demystifying Web Accessibility</h2>
      <p>In this episode, we discuss the core principles of WCAG, semantic HTML, and how to build inclusive digital experiences.</p>
      
      {/* 
        Using a standard sample MP3. In a real scenario, this would be the actual podcast file. 
        Metadata preload helps with performance.
      */}
      <audio 
        ref={audioRef} 
        controls 
        preload="metadata"
        title="Web Accessibility Podcast Episode 1"
      >
        <source src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>

      <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>
        <button 
          onClick={handlePlay} 
          style={{ padding: '0.5rem 1rem', background: 'var(--primary)', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
          aria-label="Play podcast"
        >
          Play Custom
        </button>
        <button 
          onClick={handlePause}
          style={{ padding: '0.5rem 1rem', background: 'var(--secondary)', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
          aria-label="Pause podcast"
        >
          Pause Custom
        </button>
      </div>
    </section>
  );
}

export default PodcastPlayer;
