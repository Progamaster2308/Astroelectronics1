import React from 'react';
import './Navbar.css';

/**
 * Navbar Fusionado
 * - Mantiene la estética Cyberpunk original.
 * - Integra las acciones globales de la app (Admin y Carrito).
 * - Remueve los botones de Cómputo, Laptops y Contacto solicitados.
 */
export default function Navbar({ 
  vistaActual, 
  handleToggleAdminMode, 
  itemsCarrito, 
  carritoTotal, 
  setVistaActual,
  cartAnimate 
}) {
  return (
    <header className="navbar">
      <div className="navbar__inner">
        {/* Logotipo definitivo unificado en la parte superior izquierda */}
        <a 
          className="navbar__brand" 
          href="#" 
          onClick={(e) => {
            e.preventDefault();
            setVistaActual('tienda');
          }}
          aria-label="Astro Electronic - Inicio"
        >
          <span className="navbar__brandGlow">Astro Electronic</span>
        </a>

        {/* Acciones interactivas de la aplicación (Lado derecho) */}
        <div className="navbar__actions">
          {/* Botón de acceso administrativo (Simulado / Visual) */}
          <button 
            className={`view-toggle-btn ${vistaActual === 'admin' ? 'active-admin-mode' : ''}`}
            onClick={handleToggleAdminMode}
            style={{ padding: '8px 16px', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer' }}
          >
            {vistaActual === 'admin' ? "Vista Usuario" : "Vista Admin"}
          </button>

          {/* Botón interactivo para ver el funcionamiento del carrito */}
          <div 
            className={`action-item cart-highlight ${cartAnimate ? 'anim-pop-cart' : ''}`} 
            onClick={() => setVistaActual('carrito')}
            style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            <span style={{ fontSize: '1.2rem' }}>🛒</span> 
            <div className="cart-badge-count">{itemsCarrito}</div>
            <span className="cart-total">${carritoTotal.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </header>
  );
}