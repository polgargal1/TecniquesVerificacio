import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import PodcastPage from './pages/PodcastPage';
import ContactPage from './pages/ContactPage';
import AuditPage from './pages/AuditPage';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/podcast" element={<PodcastPage />} />
        <Route path="/contacto" element={<ContactPage />} />
        <Route path="/auditoria" element={<AuditPage />} />
      </Routes>
    </Layout>
  );
}

export default App;
