import React, { useState, useRef } from 'react';

function ContactForm() {
  const [formData, setFormData] = useState({ nombre: '', email: '', mensaje: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const liveRegionRef = useRef(null);

  const validate = () => {
    const newErrors = {};
    if (!formData.nombre.trim()) newErrors.nombre = 'El nombre es obligatorio.';
    if (!formData.email.trim()) {
      newErrors.email = 'El correo electrónico es obligatorio.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'El formato del correo electrónico es inválido.';
    }
    if (!formData.mensaje.trim()) newErrors.mensaje = 'El mensaje no puede estar vacío.';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true);
      setFormData({ nombre: '', email: '', mensaje: '' });
      // El mensaje de éxito será anunciado por aria-live
    } else {
      setSubmitted(false);
    }
  };

  return (
    <section className="contact-form-container glass-panel" aria-labelledby="form-title">
      <h2 id="form-title">Formulario de Contacto</h2>
      
      {/* Región ARIA Live para anuncios dinámicos */}
      <div 
        ref={liveRegionRef} 
        aria-live="polite" 
        className="sr-only" 
        role="status"
      >
        {submitted && "¡Formulario enviado con éxito! Nos pondremos en contacto contigo pronto."}
        {Object.keys(errors).length > 0 && `Hay ${Object.keys(errors).length} errores en el formulario.`}
      </div>

      {submitted ? (
        <div className="success-message" role="alert">
          <p>¡Gracias por tu mensaje! Hemos recibido tu información correctamente.</p>
          <button onClick={() => setSubmitted(false)} className="btn btn-primary">Enviar otro mensaje</button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="nombre">Nombre Completo:</label>
            <input
              type="text"
              id="nombre"
              name="nombre"
              value={formData.nombre}
              onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
              aria-invalid={!!errors.nombre}
              aria-describedby={errors.nombre ? "nombre-error" : undefined}
              required
            />
            {errors.nombre && (
              <span id="nombre-error" className="error-text">{errors.nombre}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="email">Correo Electrónico:</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
              required
            />
            {errors.email && (
              <span id="email-error" className="error-text">{errors.email}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="mensaje">Mensaje:</label>
            <textarea
              id="mensaje"
              name="mensaje"
              rows="5"
              value={formData.mensaje}
              onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
              aria-invalid={!!errors.mensaje}
              aria-describedby={errors.mensaje ? "mensaje-error" : undefined}
              required
            ></textarea>
            {errors.mensaje && (
              <span id="mensaje-error" className="error-text">{errors.mensaje}</span>
            )}
          </div>

          <button type="submit" className="btn btn-primary">
            Enviar Mensaje
          </button>
        </form>
      )}
    </section>
  );
}

export default ContactForm;
