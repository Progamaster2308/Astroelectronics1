import React from 'react';

function CartView({ items, total, carrito = [], onEliminarItem, onVerProducto, onLimpiar, onRegresar }) {
  return (
    <div className="cart-checkout-view">
      <div className="cart-view-header">
        <h2>Resumen de Carrito Reservado</h2>
        <button onClick={onRegresar} className="cart-back-btn">← Volver al Catálogo</button>
      </div>

      {items === 0 ? (
        <div className="cart-empty-container">
          <span className="cart-empty-icon">🛒</span>
          <p className="cart-empty-text">Tu carrito está completamente vacío.</p>
          <button onClick={onRegresar} className="cart-explore-btn">Explorar Tienda</button>
        </div>
      ) : (
        <div className="cart-main-grid">
          
          {/* COLUMNA IZQUIERDA: LISTA DE PRODUCTOS */}
          <div className="cart-left-column">
            <div className="cart-items-summary-box">
              <p className="cart-summary-title">Total de Artículos en Cola: <strong>{items} unidades</strong></p>
              <p className="cart-summary-subtitle">Los artículos han sido validados con la base de datos local y retienen prioridad de salida.</p>
            </div>

            {/* Listado de tarjetas de producto */}
            <div className="cart-items-list">
              {carrito.map((producto) => (
                <div key={producto.id} className="cart-item-card">
                  <div className="cart-item-info-wrapper">
                    <img 
                      src={producto.imagen} 
                      alt={producto.nombre} 
                      className="cart-item-img"
                      onClick={() => onVerProducto(producto)}
                    />
                    <div className="cart-item-details">
                      <span className="cart-item-sku">{producto.sku}</span>
                      <h4 onClick={() => onVerProducto(producto)} className="cart-item-name">
                        {producto.nombre}
                      </h4>
                      <span className="cart-item-price">
                        ${producto.precio.toLocaleString()} MXN <small>x {producto.cantidad}</small>
                      </span>
                    </div>
                  </div>

                  <div className="cart-item-actions">
                    <button onClick={() => onVerProducto(producto)} className="cart-btn-view">
                      👁️ Mirar
                    </button>
                    <button onClick={() => onEliminarItem(producto.id)} className="cart-btn-delete">
                      ✕ Quitar
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <button onClick={onLimpiar} className="cart-btn-clear">Vaciar Carrito</button>
          </div>

          {/* COLUMNA DERECHA: TOTALES Y PAGO */}
          <div className="cart-right-column">
            <div className="cart-total-info">
              <h3 className="cart-total-title">Total de Orden</h3>
              <p className="cart-total-amount">${total.toLocaleString()} MXN</p>
              <p className="cart-total-legal">* IVA Incluido / Facturación disponible en la siguiente pantalla.</p>
            </div>
            <button 
              onClick={() => alert('Flujo de Pago seguro procesado con éxito')} 
              className="cart-btn-pay"
            >
              Proceder al Pago Seguro
            </button>
          </div>

        </div>
      )}
    </div>
  );
}

export default CartView;