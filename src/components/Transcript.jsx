import React from 'react';

function Transcript() {
  return (
    <section id="transcript" className="transcript-container glass-panel" aria-labelledby="transcript-title">
      <h2 id="transcript-title" className="section-title">Episode Transcript</h2>
      <div className="transcript-content" tabIndex="0" aria-label="Scrollable transcript content">
        <p><span className="speaker">Host:</span> Welcome to the A11y Podcast. Today we are talking about semantic HTML and why it matters.</p>
        <p><span className="speaker">Guest:</span> Thanks for having me. Semantic HTML is the foundation of an accessible web page. It provides structural meaning to assistive technologies like screen readers.</p>
        <p><span className="speaker">Host:</span> Exactly. When we use a `&lt;button&gt;` tag instead of a `&lt;div&gt;` with an onclick handler, we get keyboard focus and enter-key activation for free.</p>
        <p><span className="speaker">Guest:</span> Yes! And using correct heading levels helps users navigate the page efficiently. It's essentially an outline for the content.</p>
        <p><span className="speaker">Host:</span> What about multimedia? As we are doing here today, providing transcripts for audio and captions for video is crucial.</p>
        <p><span className="speaker">Guest:</span> Absolutely. Transcripts are not just for deaf or hard-of-hearing users; they benefit everyone, including those in noisy environments or people who prefer reading.</p>
        <p><span className="speaker">Host:</span> That's a great point. And integrating these directly into the web interface, like we're doing now, provides the best user experience.</p>
        <p><span className="speaker">Guest:</span> Integrating the transcript next to the player is a fantastic design pattern. Users can follow along easily.</p>
      </div>
    </section>
  );
}

export default Transcript;
