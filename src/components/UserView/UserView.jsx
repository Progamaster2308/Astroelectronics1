import React, { useState } from 'react';

function UserView({ 
  productos, 
  categoriaSeleccionada, 
  setCategoriaSeleccionada, 
  agregarAlCarrito, 
  toggleFavorito, 
  favoritos,
  abrirModalProducto
}) {
  const [filtrosAbiertos, setFiltrosAbiertos] = useState({
    marcas: true,
    presupuesto: true,
    disponibilidad: true
  });

  const [busquedaTexto, setBusquedaTexto] = useState("");
  const [marcasSeleccionadas, setMarcasSeleccionadas] = useState([]);
  const [precioMaximo, setPrecioMaximo] = useState(30000);
  const [soloDisponibles, setSoloDisponibles] = useState(false);

  const toggleSeccionFiltro = (seccion) => {
    setFiltrosAbiertos(prev => ({ ...prev, [seccion]: !prev[seccion] }));
  };

  const handleMarcaChange = (marca) => {
    const marcaSanitizada = String(marca).replace(/[^a-zA-DR-Z0-9]/gi, '');
    if (marcasSeleccionadas.includes(marcaSanitizada)) {
      setMarcasSeleccionadas(marcasSeleccionadas.filter(m => m !== marcaSanitizada));
    } else {
      setMarcasSeleccionadas([...marcasSeleccionadas, marcaSanitizada]);
    }
  };

  const limpiarTodosLosFiltros = () => {
    setBusquedaTexto("");
    setMarcasSeleccionadas([]);
    setPrecioMaximo(30000);
    setSoloDisponibles(false);
    setCategoriaSeleccionada("Todas");
  };

  const productosFiltrados = productos.filter(producto => {
    const textoQuery = busquedaTexto.toLowerCase().trim();
    const cumpleTexto = !textoQuery || 
                         producto.nombre.toLowerCase().includes(textoQuery) || 
                         producto.marca.toLowerCase().includes(textoQuery);
    const cumpleMarca = marcasSeleccionadas.length === 0 || marcasSeleccionadas.includes(producto.marca);
    const cumpleCategoria = categoriaSeleccionada === "Todas" || producto.categoria === categoriaSeleccionada;
    const cumplePrecio = producto.precio <= (Number(precioMaximo) || 30000);
    const cumpleDisponibilidad = !soloDisponibles || producto.stock > 0;
    
    return cumpleTexto && cumpleMarca && cumpleCategoria && cumplePrecio && cumpleDisponibilidad;
  });

  return (
    <div className="store-layout">
      {/* BARRA LATERAL DE FILTROS ACORDEÓN */}
      <aside className="sidebar-filters">
        {((marcasSeleccionadas.length > 0 || precioMaximo < 30000 || soloDisponibles || busquedaTexto !== "" || categoriaSeleccionada !== "Todas")) && (
          <button className="reset-all-filters-btn anim-fade-in" onClick={limpiarTodosLosFiltros}>
          Limpiar todos los filtros
          </button>
        )}

        {/* Bloque Marcas */}
        <div className="filter-block">
          <div className="filter-block-header" onClick={() => toggleSeccionFiltro('marcas')}>
            <h3>FILTRAR POR MARCA</h3>
            <span className={`arrow-icon ${filtrosAbiertos.marcas ? 'open' : ''}`}>▼</span>
          </div>
          {filtrosAbiertos.marcas && (
            <div className="filter-block-content anim-fade-in">
              {['ASUS', 'LOGITECH', 'NVIDIA', 'PLAYSTATION', 'NINTENDO', 'MSI'].map(marca => (
                <label key={marca} className="checkbox-container">
                  <input type="checkbox" checked={marcasSeleccionadas.includes(marca)} onChange={() => handleMarcaChange(marca)} />
                  <span className="brand-txt-label">{marca}</span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Bloque Presupuesto */}
        <div className="filter-block">
          <div className="filter-block-header" onClick={() => toggleSeccionFiltro('presupuesto')}>
            <h3>PRESUPUESTO</h3>
            <span className={`arrow-icon ${filtrosAbiertos.presupuesto ? 'open' : ''}`}>▼</span>
          </div>
          {filtrosAbiertos.presupuesto && (
            <div className="filter-block-content anim-fade-in">
              <input type="range" min="1000" max="30000" step="500" value={precioMaximo} onChange={(e) => setPrecioMaximo(Number(e.target.value))} className="cyber-range" />
              <div className="price-labels"><span className="price-tag-view">${precioMaximo.toLocaleString()} MXN</span></div>
            </div>
          )}
        </div>

        {/* Bloque Disponibilidad */}
        <div className="filter-block">
          <div className="filter-block-header" onClick={() => toggleSeccionFiltro('disponibilidad')}>
            <h3>DISPONIBILIDAD</h3>
            <span className={`arrow-icon ${filtrosAbiertos.disponibilidad ? 'open' : ''}`}>▼</span>
          </div>
          {filtrosAbiertos.disponibilidad && (
            <div className="filter-block-content anim-fade-in">
              <label className="checkbox-container">
                <input type="checkbox" checked={soloDisponibles} onChange={(e) => setSoloDisponibles(e.target.checked)} />
                <span className="brand-txt-label">Ocultar productos agotados</span>
              </label>
            </div>
          )}
        </div>
      </aside>

      {/* SECCIÓN DE PRODUCTOS */}
      <section className="products-section">
        {/* Barra de búsqueda integrada */}
        <div className="search-bar-container" style={{ maxWidth: '100%', marginBottom: '1.5rem', position: 'relative' }}>
          <input 
            type="text" 
            className="search-input" 
            placeholder="🔍 Buscar por nombre de producto o marca..." 
            value={busquedaTexto}
            onChange={(e) => setBusquedaTexto(e.target.value.replace(/[<>]/g, ""))} 
          />
          {busquedaTexto && (
            <button className="clear-filter-link" style={{ position: 'absolute', right: '15px', top: '30%', border: 'none', background: 'transparent', cursor: 'pointer' }} onClick={() => setBusquedaTexto("")}>
              ✕
            </button>
          )}
        </div>

        <div className="catalog-controls">
          <h2 className="catalog-title">Catálogo ({categoriaSeleccionada})</h2>
          <span className="sort-label">Mostrando <strong>{productosFiltrados.length}</strong> artículos</span>
        </div>

        <div className="products-grid">
          {productosFiltrados.length === 0 ? (
            <div className="no-results-box">
              <h3>No se encontraron productos</h3>
              <p>Prueba ajustando los parámetros de búsqueda o limpiando los filtros actuales.</p>
              <button className="clear-btn-error" onClick={limpiarTodosLosFiltros}>Restablecer Catálogo</button>
            </div>
          ) : (
            productosFiltrados.map((producto) => {
              const esFavorito = favoritos.includes(producto.id);
              const estaAgotado = producto.stock === 0;

              return (
                <div key={producto.id} className="product-card">
                  <div className="discount-badge">{producto.descuento}</div>
                  <div 
                    className={`wishlist-icon ${esFavorito ? 'fav-active' : ''}`} 
                    onClick={() => toggleFavorito(producto.id)}
                  >
                    {esFavorito ? '♥' : '♡'}
                  </div>

                  <div className="img-wrapper" onClick={() => abrirModalProducto && abrirModalProducto(producto)}>
                    <img src={producto.imagen} alt={producto.nombre} className="product-img" />
                    <div className="quick-view-overlay">VISTA RÁPIDA</div>
                  </div>

                  <div className="product-info">
                    <div className="status-badges-row">
                      {producto.envioGratis && <span className="badge-shipping">Envío gratis</span>}
                      {estaAgotado ? (
                        <span className="badge-stock out">Agotado</span>
                      ) : producto.stock <= 3 ? (
                        <span className="badge-stock low">¡Pocas piezas! ({producto.stock})</span>
                      ) : (
                        <span className="badge-stock">En Stock ({producto.stock})</span>
                      )}
                    </div>
                    
                    <span className="product-sku">{producto.sku}</span>
                    <h3 className="product-title" onClick={() => abrirModalProducto && abrirModalProducto(producto)}>
                      {producto.nombre}
                    </h3>

                    <div className="stars-rating">
                      {"★".repeat(producto.rating)}{"☆".repeat(5 - producto.rating)}
                      <span className="rating-number-label">({producto.rating})</span>
                    </div>

                    <div className="price-box">
                      <span className="old-price">${producto.precioOriginal.toLocaleString()}</span>
                      <span className="current-price">${producto.precio.toLocaleString()}</span>
                    </div>
                    
                    <button 
                      className="add-to-cart-btn" 
                      onClick={() => agregarAlCarrito(producto)}
                      disabled={estaAgotado}
                      style={{ 
                        backgroundColor: estaAgotado ? '#cccccc' : '#0b0b0f', 
                        borderColor: estaAgotado ? '#cccccc' : '#0b0b0f',
                        cursor: estaAgotado ? 'not-allowed' : 'pointer',
                        color: estaAgotado ? '#666666' : '#ffffff'
                      }}
                    >
                      {estaAgotado ? 'Agotado' : 'Añadir al carrito'}
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
}

export default UserView;