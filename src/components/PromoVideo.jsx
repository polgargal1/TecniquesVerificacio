import React from 'react';

function PromoVideo() {
  return (
    <section id="promo-video" className="video-container glass-panel" aria-labelledby="video-title">
      <h2 id="video-title" className="section-title">Podcast Trailer</h2>
      <p>Watch a brief introduction to our new series on Web Accessibility.</p>
      
      {/* 
        Using a sample MP4 video. In a real scenario, this would be the podcast trailer.
      */}
      <video 
        controls 
        preload="metadata" 
        poster="https://peach.blender.org/wp-content/uploads/title_anouncement.jpg"
        aria-label="Promotional video for the accessibility podcast"
      >
        <source src="http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" type="video/mp4" />
        <track kind="subtitles" srcLang="en" label="English" default src="/sample-subtitles.vtt" />
        Your browser does not support the video tag.
      </video>
    </section>
  );
}

export default PromoVideo;
