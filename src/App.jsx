import React, { useState } from 'react';
import Navbar from './components/Navbar/Navbar';
import Breadcrumbs from './components/Breadcrumbs/Breadcrumbs';
import UserView from './components/UserView/UserView';
import AdminView from './components/AdminView/AdminView';
import Footer from './components/Footer/Footer';
import Login from './components/Login/Login';
import CartView from './components/CartView/CartView';
import './App.css';

const INITIAL_PRODUCTS = [
  { id: 1, sku: "SKU: 10003051", nombre: "Laptop Gamer ASUS ROG Strix G16", marca: "ASUS", categoria: "Laptops", precioOriginal: 28999, precio: 24999, descuento: "-14%", imagen: "/src/assets/logo.png", rating: 5, stock: 4, envioGratis: true },
  { id: 2, sku: "SKU: 10021681", nombre: "PlayStation 5 Slim 1TB Digital Edition", marca: "PLAYSTATION", categoria: "Consolas", precioOriginal: 11999, precio: 10499, descuento: "-12%", imagen: "/src/assets/logo.png", rating: 4, stock: 8, envioGratis: true },
  { id: 3, sku: "SKU: 10013401", nombre: "Tarjeta de Video NVIDIA RTX 4070 Ti", marca: "NVIDIA", categoria: "Componentes", precioOriginal: 17500, precio: 15800, descuento: "-10%", imagen: "/src/assets/logo.png", rating: 5, stock: 2, envioGratis: false },
  { id: 4, sku: "SKU: 10014831", nombre: "Consola Nintendo Switch Modelo OLED", marca: "NINTENDO", categoria: "Consolas", precioOriginal: 7999, precio: 6799, descuento: "-15%", imagen: "/src/assets/logo.png", rating: 4, stock: 12, envioGratis: true },
  { id: 5, sku: "SKU: 10002266", nombre: "Monitor Gamer MSI 27\" Optix Curvo 165Hz", marca: "MSI", categoria: "Monitores", precioOriginal: 5299, precio: 4500, descuento: "-15%", imagen: "/src/assets/logo.png", rating: 5, stock: 0, envioGratis: false },
  { id: 6, sku: "SKU: 10016501", nombre: "Mouse Gamer Logitech G-Pro Wireless RGB", marca: "LOGITECH", categoria: "Periféricos", precioOriginal: 2290, precio: 1890, descuento: "-17%", imagen: "/src/assets/logo.png", rating: 4, stock: 15, envioGratis: false }
];

function App() {
  const [vistaActual, setVistaActual] = useState('tienda'); // 'tienda', 'admin' o 'carrito'
  const [mostrarModalLogin, setMostrarModalLogin] = useState(false);
  
  const [productos, setProductos] = useState(INITIAL_PRODUCTS);
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("Todas");
  
  const [carrito, setCarrito] = useState([]); // Estructura de objetos detallados
  const [carritoTotal, setCarritoTotal] = useState(0);
  const [favoritos, setFavoritos] = useState([]);
  const [toastMensaje, setToastMensaje] = useState("");
  const [mostrarToast, setMostrarToast] = useState(false);
  const [cartAnimate, setCartAnimate] = useState(false);
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);

  // Calcula dinámicamente las unidades sumando las cantidades de cada artículo
  const itemsCarrito = carrito.reduce((total, item) => total + item.cantidad, 0);

  const lanzarToast = (mensaje) => {
    setToastMensaje(mensaje);
    setMostrarToast(true);
    setTimeout(() => { setMostrarToast(false); }, 2500);
  };

  const agregarAlCarrito = (producto) => {
    if (producto.stock === 0) {
      lanzarToast(`Error: ${producto.nombre} no tiene inventario.`);
      return;
    }

    setCarrito(prevCarrito => {
      const existe = prevCarrito.find(item => item.id === producto.id);
      if (existe) {
        if (existe.cantidad >= producto.stock) {
          lanzarToast(`Límite de stock alcanzado para este producto.`);
          return prevCarrito;
        }
        return prevCarrito.map(item => 
          item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item
        );
      }
      return [...prevCarrito, { ...producto, cantidad: 1 }];
    });

    setCarritoTotal(prev => prev + producto.precio);
    setCartAnimate(true);
    setTimeout(() => setCartAnimate(false), 800);
    lanzarToast(`¡Añadido al carrito!`);
  };

  const eliminarDelCarrito = (id) => {
    const productoAEliminar = carrito.find(item => item.id === id);
    if (productoAEliminar) {
      setCarritoTotal(prev => prev - (productoAEliminar.precio * productoAEliminar.cantidad));
      setCarrito(carrito.filter(item => item.id !== id));
      lanzarToast("Producto removido del carrito.");
    }
  };

  const limpiarCarritoTotal = () => {
    setCarrito([]);
    setCarritoTotal(0);
    lanzarToast("Carrito restablecido visualmente.");
  };

  const toggleFavorito = (id) => {
    if (favoritos.includes(id)) {
      setFavoritos(favoritos.filter(favId => favId !== id));
    } else {
      setFavoritos([...favoritos, id]);
    }
  };

  const handleToggleAdminMode = () => {
    if (vistaActual === 'admin') {
      setVistaActual('tienda');
    } else {
      setMostrarModalLogin(true);
    }
  };

  const handleAuthSuccess = () => {
    setMostrarModalLogin(false);
    setVistaActual('admin');
    lanzarToast("Simulación de sesión iniciada correctamente.");
  };

  const handleCrearProducto = (datos) => {
    if (!datos.nuevoNombre || !datos.nuevaMarca || !datos.nuevoPrecio || !datos.nuevoStock) {
      lanzarToast("Faltan datos obligatorios.");
      return false;
    }

    const precioVenta = Number(datos.nuevoPrecio);
    const precioBaseOriginal = Math.round(precioVenta * 1.15);
    const porcentajeDescuento = Math.round(((precioBaseOriginal - precioVenta) / precioBaseOriginal) * 100);

    const nuevoProd = {
      id: productos.length + 1,
      sku: `SKU: 1002${Math.floor(Math.random() * 9000) + 1000}`,
      nombre: datos.nuevoNombre,
      marca: datos.nuevaMarca.toUpperCase(),
      categoria: datos.nuevaCategoria,
      precioOriginal: precioBaseOriginal,
      precio: precioVenta,
      descuento: `-${porcentajeDescuento}%`,
      imagen: datos.nuevoUrlImagen || "/src/assets/logo.png",
      rating: 5,
      stock: Number(datos.nuevoStock),
      envioGratis: true
    };

    setProductos([nuevoProd, ...productos]);
    lanzarToast(`Producto registrado en el catálogo.`);
    return true;
  };

  const modificarStockAdmin = (id, valor) => {
    setProductos(productos.map(p => p.id === id ? { ...p, stock: Math.max(0, parseInt(valor) || 0) } : p));
  };

  const modificarPrecioAdmin = (id, valor) => {
    setProductos(productos.map(p => p.id === id ? { ...p, precio: Math.max(0, parseInt(valor) || 0) } : p));
  };

  const eliminarProductoAdmin = (id) => {
    setProductos(productos.filter(p => p.id !== id));
    lanzarToast("Producto removido.");
  };

  const productoModalActualizado = productoSeleccionado 
    ? productos.find(p => p.id === productoSeleccionado.id) || productoSeleccionado
    : null;

  return (
    <div className="app-container" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <div className={`cyber-toast ${mostrarToast ? 'toast-visible' : ''}`}>⚡ {toastMensaje}</div>

      {/* MODAL DE LOGIN SIMULADO */}
      {mostrarModalLogin && (
        <Login onAuthSuccess={handleAuthSuccess} onCancel={() => setMostrarModalLogin(false)} />
      )}

      {/* HEADER CON LOGOTIPO SUPERIOR UNIFICADO */}
      <header className="cyber-header">
        <div className="header-top">
          <div className="logo-link" style={{ cursor: 'pointer' }} onClick={() => setVistaActual('tienda')}>
            <div className="brand-logo-wrapper">
              <img 
                src="/src/assets/image.png" 
                alt="Astro Electronics" 
                style={{ height: '42px', objectFit: 'contain' }}
              />
            </div>
          </div>

          <div className="header-actions">
            <button 
              className={`view-toggle-btn ${vistaActual === 'admin' ? 'active-admin-mode' : ''}`}
              onClick={handleToggleAdminMode}
            >
              {vistaActual === 'admin' ? "Vista Usuario" : " Vista Admin"}
            </button>
            <div 
              className={`action-item cart-highlight ${cartAnimate ? 'anim-pop-cart' : ''}`} 
              onClick={() => setVistaActual('carrito')}
              style={{ cursor: 'pointer' }}
            >
              <span>🛒</span> 
              <div className="cart-badge-count">{itemsCarrito}</div>
              <span className="cart-total">${carritoTotal.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {vistaActual === 'tienda' && (
          <nav className="mega-submenu">
            <div className="submenu-content">
              {['Todas', 'Laptops', 'Consolas', 'Componentes', 'Monitores', 'Periféricos'].map(cat => (
                <span key={cat} className={`submenu-tab ${categoriaSeleccionada === cat ? 'tab-active' : ''}`} onClick={() => setCategoriaSeleccionada(cat)}>{cat}</span>
              ))}
            </div>
          </nav>
        )}
      </header>

      {/* ÁREA DE CONTENIDO PRINCIPAL */}
      <div className="main-viewport" style={{ flex: '1 0 auto' }}>
        <div className="main-content">
          <div className="breadcrumbs-row">
            <Breadcrumbs 
              items={
                vistaActual === 'tienda' 
                  ? [
                      { label: 'Inicio', onClick: () => { setVistaActual('tienda'); setCategoriaSeleccionada('Todas'); } },
                      { label: 'Catálogo', onClick: () => setCategoriaSeleccionada('Todas') },
                      { label: categoriaSeleccionada }
                    ] 
                  : vistaActual === 'admin' 
                  ? [
                      { label: 'Inicio', onClick: () => setVistaActual('tienda') },
                      { label: 'Dashboard Admin', onClick: () => setVistaActual('admin') },
                      { label: 'Consola Maestro' }
                    ] 
                  : [
                      { label: 'Inicio', onClick: () => setVistaActual('tienda') },
                      { label: 'Checkout' },
                      { label: 'Mi Carrito' }
                    ]
              } 
            />
          </div>

          {vistaActual === 'tienda' && (
            <UserView 
              productos={productos}
              categoriaSeleccionada={categoriaSeleccionada}
              setCategoriaSeleccionada={setCategoriaSeleccionada}
              agregarAlCarrito={agregarAlCarrito}
              toggleFavorito={toggleFavorito}
              favoritos={favoritos}
              abrirModalProducto={(prod) => setProductoSeleccionado(prod)}
            />
          )}

          {vistaActual === 'admin' && (
            <AdminView 
              productos={productos}
              handleCrearProducto={handleCrearProducto}
              modificarPrecioAdmin={modificarPrecioAdmin}
              modificarStockAdmin={modificarStockAdmin}
              eliminarProductoAdmin={eliminarProductoAdmin}
            />
          )}

          {vistaActual === 'carrito' && (
            <CartView 
              items={itemsCarrito} 
              total={carritoTotal} 
              carrito={carrito}
              onEliminarItem={eliminarDelCarrito}
              onVerProducto={(prod) => setProductoSeleccionado(prod)}
              onLimpiar={limpiarCarritoTotal} 
              onRegresar={() => setVistaActual('tienda')} 
            />
          )}
        </div>
      </div>

      {/* QUICK VIEW / MODAL */}
      {productoModalActualizado && (
        <div className="modal-overlay" onClick={() => setProductoSeleccionado(null)}>
          <div className="modal-window" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setProductoSeleccionado(null)}>×</button>
            <div className="modal-split-layout">
              <div className="modal-left-img">
                <img src={productoModalActualizado.imagen} alt={productoModalActualizado.nombre} />
              </div>
              <div className="modal-right-info">
                <span className="modal-sku-txt">{productoModalActualizado.sku}</span>
                <h2>{productoModalActualizado.nombre}</h2>
                <div className="modal-stars">
                  {"★".repeat(productoModalActualizado.rating)}{"☆".repeat(5 - productoModalActualizado.rating)}
                </div>
                <hr className="modal-divider" />
                <p className="modal-description-txt">
                  Disfruta de la mejor tecnología gaming con el modelo de {productoModalActualizado.marca}. Un producto de alto rendimiento diseñado exclusivamente para satisfacer tus necesidades en la categoría de {productoModalActualizado.categoria}.
                </p>
                <div className="modal-price-box">
                  <span className="modal-old-price">${productoModalActualizado.precioOriginal.toLocaleString()} MXN</span>
                  <span className="modal-current-price">${productoModalActualizado.precio.toLocaleString()} MXN</span>
                  <span className="modal-save-txt">¡Ahorras un {productoModalActualizado.descuento.replace('-', '')}!</span>
                </div>
                <div className="modal-actions-row">
                  <button 
                    className="modal-add-btn" 
                    disabled={productoModalActualizado.stock === 0}
                    onClick={() => {
                      agregarAlCarrito(productoModalActualizado);
                      setProductoSeleccionado(null);
                    }}
                    style={{
                      backgroundColor: productoModalActualizado.stock === 0 ? '#cccccc' : '#0b0b0f',
                      borderColor: productoModalActualizado.stock === 0 ? '#cccccc' : '#0b0b0f',
                      color: productoModalActualizado.stock === 0 ? '#666666' : '#ffffff',
                      cursor: productoModalActualizado.stock === 0 ? 'not-allowed' : 'pointer'
                    }}
                  >
                    {productoModalActualizado.stock === 0 ? 'Agotado' : 'Añadir al Carrito'}
                  </button>
                  <button 
                    className="modal-fav-btn"
                    onClick={() => toggleFavorito(productoModalActualizado.id)}
                    style={{ color: favoritos.includes(productoModalActualizado.id) ? '#ff3366' : '#495057' }}
                  >
                    {favoritos.includes(productoModalActualizado.id) ? '♥ Favorito' : '♡ Guardar'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PIE DE PÁGINA PROFESIONAL - Oculto en modo Admin y Carrito */}
      {vistaActual !== 'admin' && vistaActual !== 'carrito' && <Footer />}
    </div>
  );
}

export default App;