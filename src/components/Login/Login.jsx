import React, { useState } from 'react';

function Login({ onAuthSuccess, onCancel }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulación puramente visual: permite el acceso directo con cualquier dato
    onAuthSuccess();
  };

  return (
    <div className="login-modal-overlay" style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', backgroundColor: 'rgba(0,0,0,0.85)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 5000 }}>
      <div className="login-card" style={{ backgroundColor: '#121216', padding: '2.5rem', borderRadius: '8px', border: '1px solid #222', width: '100%', maxWidth: '400px', color: '#fff' }}>
        <h2 style={{ textAlign: 'center', color: '#00e5ff', marginBottom: '0.5rem' }}>Panel de Acceso Fake</h2>
        <p style={{ textAlign: 'center', color: '#666', fontSize: '0.85rem', marginBottom: '2rem' }}>Ingresa cualquier correo y contraseña</p>
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label style={{ fontSize: '0.85rem', color: '#aaa' }}>Correo Electrónico</label>
            <input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
              style={{ padding: '0.75rem', borderRadius: '4px', border: '1px solid #333', backgroundColor: '#0b0b0f', color: '#fff' }} 
              placeholder="ejemplo@astro.com" 
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label style={{ fontSize: '0.85rem', color: '#aaa' }}>Contraseña</label>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
              style={{ padding: '0.75rem', borderRadius: '4px', border: '1px solid #333', backgroundColor: '#0b0b0f', color: '#fff' }} 
              placeholder="••••••••" 
            />
          </div>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <button type="button" onClick={onCancel} style={{ flex: 1, padding: '0.75rem', borderRadius: '4px', border: '1px solid #444', backgroundColor: 'transparent', color: '#fff', cursor: 'pointer' }}>Cancelar</button>
            <button type="submit" style={{ flex: 1, padding: '0.75rem', borderRadius: '4px', border: 'none', backgroundColor: '#00e5ff', color: '#000', fontWeight: 'bold', cursor: 'pointer' }}>Ingresar</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;