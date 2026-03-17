import React from 'react';

function Header() {
  return (
    <header className="glass-panel">
      <h1>A11y Podcast</h1>
      <nav aria-label="Main Navigation">
        <ul>
          <li><a href="#main-content">Home</a></li>
          <li><a href="#podcast-player">Listen</a></li>
          <li><a href="#transcript">Transcript</a></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
