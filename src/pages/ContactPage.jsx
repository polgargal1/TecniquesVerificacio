import React from 'react';
import ContactForm from '../components/ContactForm';

function ContactPage() {
  return (
    <div className="page-contact">
      <header className="page-header">
        <h1>Contacta con Nosotros</h1>
        <p>Utiliza este formulario accesible para enviarnos tus dudas, sugerencias o comentarios sobre el proyecto.</p>
      </header>
      
      <div className="contact-grid">
        <ContactForm />
        
        <aside className="contact-info glass-panel">
          <h2>Otras vías de contacto</h2>
          <p>También puedes encontrarnos a través de los siguientes canales:</p>
          <ul>
            <li><strong>Email:</strong> info@accesibilidadweb.es</li>
            <li><strong>Teléfono:</strong> +34 900 000 000</li>
            <li><strong>Dirección:</strong> Calle de la Accesibilidad, 42, Barcelona.</li>
          </ul>
        </aside>
      </div>
    </div>
  );
}

export default ContactPage;
