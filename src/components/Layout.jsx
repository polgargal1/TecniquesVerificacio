import React from 'react';
import Header from './Header';
import Footer from './Footer';

function Layout({ children }) {
  return (
    <div className="app-container">
      <a href="#main-content" className="skip-link">Saltar al contenido principal</a>
      <Header />
      <main id="main-content" tabIndex="-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}

export default Layout;
