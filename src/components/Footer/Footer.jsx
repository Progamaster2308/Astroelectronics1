import React, { useState } from 'react';

/**
 * Footer Corporativo Robusto
 * - Estructura basada en columnas para información corporativa y boletín.
 * - Incluye datos de contacto regionales solicitados.
 * - Flujo visual interactivo para la suscripción al boletín.
 */
export default function Footer() {
  const [emailBoletin, setEmailBoletin] = useState("");

  const handleSuscripcion = (e) => {
    e.preventDefault();
    if (emailBoletin.trim()) {
      alert(`¡Gracias! El correo ${emailBoletin} ha sido registrado visualmente en el boletín.`);
      setEmailBoletin("");
    }
  };

  return (
    <footer className="corporate-footer">
      <div className="footer-top-grid">
        {/* Columna 1: Soporte */}
        <div className="footer-column">
          <h4>Soporte Técnico</h4>
          <ul>
            <li><a href="#ayuda">Centro de Ayuda en Línea</a></li>
            <li><a href="#rastreo">Rastreo de Guías de Envío</a></li>
            <li><a href="#garantias">Garantías Astro Protege</a></li>
          </ul>
        </div>

        {/* Columna 2: Conócenos */}
        <div className="footer-column">
          <h4>Conócenos</h4>
          <ul>
            <li><a href="#nosotros">Acerca de Astro Electronic</a></li>
            <li><a href="#sucursales">Nuestras Sucursales</a></li>
            <li><a href="#legales">Términos y Condiciones Legales</a></li>
          </ul>
        </div>

        {/* Columna 3: Contacto (Información explícita del sitio) */}
        <div className="footer-column">
          <h4>Contacto Central</h4>
          <ul className="contact-info-list">
            <li>Av. Por aqui y Por alla , San Luis Río Colorado, Sonora</li>
            <li>soporte@astroelectronic.com</li>
            <li>+52 666-6666</li>
            <li>Lun - Sáb: 9:00 AM - 8:00 PM</li>
          </ul>
        </div>

        {/* Columna 4: Boletín Informativo */}
        <div className="footer-column">
          <h4>Boletín Cyber-Ofertas</h4>
          <p>Recibe los mejores descuentos en componentes de PC de forma semanal en tu bandeja de entrada.</p>
          <form className="newsletter-form" onSubmit={handleSuscripcion}>
            <input 
              type="email" 
              placeholder="Introduce tu correo electrónico" 
              className="news-input" 
              value={emailBoletin}
              onChange={(e) => setEmailBoletin(e.target.value)}
              required
            />
            <button type="submit" className="news-btn">Unirse</button>
          </form>
        </div>
      </div>

      {/* Barra Inferior de Derechos Reservados */}
      <div className="footer-bottom-bar">
        <p>© 2026 Astro Electronic S.A. de C.V. Todos los derechos reservados. Las marcas mostradas son propiedad de sus respectivos dueños.</p>
      </div>
    </footer>
  );
}