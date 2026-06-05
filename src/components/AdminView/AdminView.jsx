import React, { useState } from 'react';

function AdminView({ productos, handleCrearProducto, modificarPrecioAdmin, modificarStockAdmin, eliminarProductoAdmin }) {
  // Estados locales para el formulario de registro
  const [nuevoNombre, setNuevoNombre] = useState("");
  const [nuevaMarca, setNuevaMarca] = useState("");
  const [nuevaCategoria, setNuevaCategoria] = useState("Laptops");
  const [nuevoPrecio, setNuevoPrecio] = useState("");
  const [nuevoStock, setNuevoStock] = useState("");
  const [nuevoUrlImagen, setNuevoUrlImagen] = useState(""); // Aquí guardaremos el Base64 de la imagen local
  
  // Lista de categorías dinámica y control de entrada para nueva categoría
  const [categorias, setCategorias] = useState(['Laptops', 'Consolas', 'Componentes', 'Monitores', 'Periféricos']);
  const [nuevaCategoriaInput, setNuevaCategoriaInput] = useState("");
  const [creandoNuevaCategoria, setCreandoNuevaCategoria] = useState(false);

  // Estados de control del panel de administración
  const [idModificado, setIdModificado] = useState(null);
  const [busquedaAdmin, setBusquedaAdmin] = useState(""); 

  // NUEVA FUNCIÓN: Lee el archivo local del dispositivo y lo convierte a una URL Base64 usable
  const handleImagenLocalChange = (e) => {
    const archivo = e.target.files[0];
    if (archivo) {
      const lector = new FileReader();
      lector.onloadend = () => {
        setNuevoUrlImagen(lector.result); // Guarda el string Base64 de la foto
      };
      lector.readAsDataURL(archivo);
    }
  };

  const enviarFormulario = (e) => {
    e.preventDefault();
    // Pasamos el string Base64 generado (o el logo por defecto si no subió nada)
    const exito = handleCrearProducto({ 
      nuevoNombre, 
      nuevaMarca, 
      nuevaCategoria, 
      nuevoPrecio, 
      nuevoStock,
      nuevoUrlImagen: nuevoUrlImagen || "/src/assets/logo.png" 
    });
    
    if (exito) {
      setNuevoNombre("");
      setNuevaMarca("");
      setNuevoPrecio("");
      setNuevoStock("");
      setNuevoUrlImagen("");
      // Limpia el input file visualmente en el DOM
      document.getElementById("input-file-producto").value = "";
    }
  };

  const handleAgregarCategoria = () => {
    const categoriaLimpia = nuevaCategoriaInput.trim();
    if (categoriaLimpia && !categorias.includes(categoriaLimpia)) {
      setCategorias([...categorias, categoriaLimpia]);
      setNuevaCategoria(categoriaLimpia);
      setNuevaCategoriaInput("");
      setCreandoNuevaCategoria(false);
    }
  };

  const handleCambioCaliente = (id, tipo, valor) => {
    if (tipo === 'precio') modificarPrecioAdmin(id, valor);
    if (tipo === 'stock') modificarStockAdmin(id, valor);
    
    setIdModificado(id);
    setTimeout(() => setIdModificado(null), 800);
  };

  const productosFiltradosAdmin = productos.filter(p => 
    p.nombre.toLowerCase().includes(busquedaAdmin.toLowerCase()) ||
    p.marca.toLowerCase().includes(busquedaAdmin.toLowerCase()) ||
    p.sku.toLowerCase().includes(busquedaAdmin.toLowerCase())
  );

  const ingresosSimulados = productos.reduce((acc, p) => acc + (p.precio * 3), 142400);
  const valorTotalInventario = productos.reduce((acc, p) => acc + (p.precio * p.stock), 0);
  const stockCriticoCount = productos.filter(p => p.stock <= 3).length;
  const productosAgotadosCount = productos.filter(p => p.stock === 0).length;

  return (
    <div className="admin-dashboard-layout">
      {/* INDICADORES KPIs */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <span className="kpi-icon">💰</span>
          <div className="kpi-data">
            <h3>Caja Central (Est.)</h3>
            <p className="kpi-value">${ingresosSimulados.toLocaleString()} MXN</p>
            <span className="kpi-sub text-green">▲ +12.5% este mes</span>
          </div>
        </div>
        
        <div className="kpi-card">
          <span className="kpi-icon">📊</span>
          <div className="kpi-data">
            <h3>Valor de Activos</h3>
            <p className="kpi-value">${valorTotalInventario.toLocaleString()} MXN</p>
            <span className="kpi-sub">Inversión en almacén</span>
          </div>
        </div>

        <div className={`kpi-card ${productosAgotadosCount > 0 ? 'highlight-kpi-alert' : ''}`}>
          <span className="kpi-icon">⚠️</span>
          <div className="kpi-data">
            <h3>Alertas de Inventario</h3>
            <p className="kpi-value">{stockCriticoCount} Refs</p>
            <span className="kpi-sub">{productosAgotadosCount} completamente agotados</span>
          </div>
        </div>
      </div>

      <div className="admin-split-grid">
        {/* TABLA DE CONTROL */}
        <div className="admin-panel-card table-wrapper-card">
          <div className="panel-card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <h3>Control de Inventario y Precios</h3>
              <p>Los cambios se guardan automáticamente tras ser ingresados</p>
            </div>
            
            <div className="admin-table-search-box" style={{ marginLeft: 'auto', minWidth: '240px' }}>
              <input 
                type="text" 
                className="search-input-admin" 
                style={{ width: '100%', padding: '6px 12px', borderRadius: '4px', border: '1px solid #ccc', fontSize: '13px' }}
                placeholder="🔍 Filtrar por SKU, nombre o marca..." 
                value={busquedaAdmin}
                onChange={(e) => setBusquedaAdmin(e.target.value)}
              />
            </div>
          </div>
          
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>SKU / Producto</th>
                  <th>Categoría</th>
                  <th>Precio ($)</th>
                  <th>Stock Físico</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {productosFiltradosAdmin.length === 0 ? (
                  <tr>
                    <td colSpan="5" style={{ textAlign: 'center', padding: '2rem', color: '#666' }}>
                      No se encontraron artículos que coincidan con la búsqueda.
                    </td>
                  </tr>
                ) : (
                  productosFiltradosAdmin.map(p => {
                    const esAgotado = p.stock === 0;
                    const esBajoStock = p.stock > 0 && p.stock <= 3;
                    
                    return (
                      <tr 
                        key={p.id} 
                        className={`${esAgotado ? 'row-out-of-stock' : esBajoStock ? 'row-alert-stock' : ''} ${idModificado === p.id ? 'row-saved-success' : ''}`}
                        style={{ backgroundColor: esAgotado ? '#fff5f5' : 'inherit' }}
                      >
                        <td>
                          <div className="table-prod-info" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <img src={p.imagen} alt="" style={{ width: '32px', height: '32px', objectFit: 'contain', borderRadius: '4px', background: '#f4f4f4' }} />
                            <div style={{ display: 'flex', flexDirection: 'column' }}>
                              <span className="table-sku">{p.sku}</span>
                              <span className="table-name" style={{ fontWeight: esAgotado ? 'bold' : 'normal' }}>{p.nombre}</span>
                            </div>
                          </div>
                        </td>
                        <td><span className="table-cat-badge">{p.categoria}</span></td>
                        <td>
                          <input 
                            type="number" 
                            value={p.precio} 
                            onChange={(e) => handleCambioCaliente(p.id, 'precio', e.target.value)} 
                            className="table-inline-input inline-price"
                          />
                        </td>
                        <td>
                          <input 
                            type="number" 
                            value={p.stock} 
                            onChange={(e) => handleCambioCaliente(p.id, 'stock', e.target.value)} 
                            className="table-inline-input inline-stock"
                            style={{ 
                              color: esAgotado ? '#cc0000' : esBajoStock ? '#ff6600' : 'inherit',
                              fontWeight: esAgotado || esBajoStock ? 'bold' : 'normal'
                            }}
                          />
                        </td>
                        <td>
                          <button className="table-delete-btn" onClick={() => eliminarProductoAdmin(p.id)}>Eliminar</button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* REGISTRO FORMULARIO */}
        <div className="admin-panel-card form-wrapper-card">
          <div className="panel-card-header">
            <h3>Alta de Nuevo Artículo</h3>
            <p>Ingresa los datos para un nuevo producto</p>
          </div>
          <form onSubmit={enviarFormulario} className="admin-form-structure">
            <div className="form-input-group">
              <label>Nombre Comercial del Producto</label>
              <input type="text" placeholder="Ej. Tarjeta Gráfica EVGA..." value={nuevoNombre} onChange={(e) => setNuevoNombre(e.target.value)} required />
            </div>

            <div className="form-row-double">
              <div className="form-input-group">
                <label>Fabricante / Marca</label>
                <input type="text" placeholder="Ej. ASUS..." value={nuevaMarca} onChange={(e) => setNuevaMarca(e.target.value)} required />
              </div>
              <div className="form-input-group">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label>Categoría</label>
                  <button 
                    type="button" 
                    onClick={() => setCreandoNuevaCategoria(!creandoNuevaCategoria)}
                    style={{ background: 'none', border: 'none', color: '#00f3ff', fontSize: '11px', cursor: 'pointer', padding: 0 }}
                  >
                    {creandoNuevaCategoria ? "✕ Cancelar" : "+ Nueva"}
                  </button>
                </div>

                {creandoNuevaCategoria ? (
                  <div style={{ display: 'flex', gap: '4px' }}>
                    <input 
                      type="text" 
                      placeholder="Nueva categoría..." 
                      value={nuevaCategoriaInput} 
                      onChange={(e) => setNuevaCategoriaInput(e.target.value)}
                      style={{ flex: 1 }}
                    />
                    <button 
                      type="button" 
                      onClick={handleAgregarCategoria}
                      style={{ padding: '0 8px', background: '#0b0b0f', border: '1px solid #00f3ff', color: '#ffffff', borderRadius: '4px', cursor: 'pointer' }}
                    >
                      ✓
                    </button>
                  </div>
                ) : (
                  <select value={nuevaCategoria} onChange={(e) => setNuevaCategoria(e.target.value)}>
                    {categorias.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                )}
              </div>
            </div>

            <div className="form-row-double">
              <div className="form-input-group">
                <label>Precio Neto Venta ($)</label>
                <input type="number" placeholder="0.00" value={nuevoPrecio} onChange={(e) => setNuevoPrecio(e.target.value)} required />
              </div>
              <div className="form-input-group">
                <label>Stock Inicial</label>
                <input type="number" placeholder="Unidades" value={nuevoStock} onChange={(e) => setNuevoStock(e.target.value)} required />
              </div>
            </div>

            {/* CAMBIO CLAVE: Input de tipo File para adjuntar archivos directamente desde la memoria local */}
            <div className="form-input-group">
              <label>Insertar imagen del Producto</label>
              <input 
                id="input-file-producto"
                type="file" 
                accept="image/*"
                onChange={handleImagenLocalChange} 
                style={{ 
                  padding: '4px 0', 
                  border: 'none', 
                  background: 'transparent',
                  color: '#666'
                }}
              />
              {nuevoUrlImagen && (
                <div style={{ marginTop: '8px', fontSize: '12px', color: '#00f3ff' }}>
                  ✓ Imagen cargada correctamente en caché
                </div>
              )}
            </div>

            <button type="submit" className="admin-submit-btn">Insertar Nuevo Producto</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AdminView;