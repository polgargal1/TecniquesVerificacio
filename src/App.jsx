import React from 'react';
import Header from './components/Header';
import PodcastPlayer from './components/PodcastPlayer';
import PromoVideo from './components/PromoVideo';
import Transcript from './components/Transcript';

function App() {
  return (
    <div className="app-container">
      <a href="#main-content" className="skip-link">Skip to main content</a>
      
      <Header />

      <main id="main-content">
        <section className="hero">
          <h2>Demystifying Web Accessibility</h2>
          <p>Join us as we explore the tools, techniques, and importance of building a web that works for everyone.</p>
        </section>

        <div className="content-grid two-cols">
          <div>
            <PodcastPlayer />
            <PromoVideo />
          </div>
          <div>
            <Transcript />
          </div>
        </div>
      </main>

      <footer>
        <p>&copy; {new Date().getFullYear()} Accessibility Podcast. All rights reserved.</p>
        <p><small>This work is licensed under a Creative Commons Attribution 4.0 International License.</small></p>
      </footer>
    </div>
  );
}

export default App;
