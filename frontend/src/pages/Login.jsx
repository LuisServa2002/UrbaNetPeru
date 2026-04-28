import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser } from '../utils/api';
import { setCurrentUser } from '../utils/storage';

const Login = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState('vecino');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Por favor complete todos los campos');
      return;
    }

    try {
      const data = await loginUser({ email, password });

      if (data.user.role !== role) {
        setError('El rol seleccionado no coincide con el rol de la cuenta');
        return;
      }

      setCurrentUser({ ...data.user, token: data.token });
      if (data.user.role === 'municipal') {
        navigate('/municipal');
      } else {
        navigate('/inicio');
      }
    } catch (err) {
      setError(err.message || 'No se pudo conectar con el servidor');
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
      backgroundColor: 'var(--bg-primary)'
    }}>
      {/* Left Column - Desktop Only Visual */}
      <div style={{
        backgroundColor: 'var(--bg-secondary)',
        backgroundImage: 'linear-gradient(rgba(11, 17, 32, 0.8), rgba(11, 17, 32, 0.8)), url("https://images.unsplash.com/photo-1544984243-ec57ea16fe25?q=80&w=1200&auto=format&fit=crop")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        padding: '60px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        borderRight: '1px solid var(--border)'
      }} className="desktop-visual">
        <h1 style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '24px', color: 'var(--blue-accent)' }}>UrbanetPeru</h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '500px' }}>
          Conectando a los ciudadanos con su municipalidad para construir ciudades más inteligentes y seguras.
        </p>
      </div>

      {/* Right Column - Login Form */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px'
      }}>
        <div style={{
          width: '100%',
          maxWidth: '420px',
          padding: '40px',
          backgroundColor: 'var(--bg-card)',
          borderRadius: 'var(--radius-xl)',
          border: '1px solid var(--border)',
          boxShadow: 'var(--shadow-lg)'
        }} className="animate-fade">
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
             <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: 'var(--blue-main)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', color: 'white' }}>
               <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14h2M14 14h2M8 18h2M14 18h2"/></svg>
             </div>
            <h2 style={{ fontSize: '1.75rem', fontWeight: '800', marginBottom: '8px', color: 'white', letterSpacing: '-0.025em' }}>Bienvenido</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: '500' }}>Plataforma inteligente de reporte ciudadano</p>
          </div>

          <form onSubmit={handleLogin}>
            <div style={{ marginBottom: '24px' }}>
              <label style={{ display: 'block', marginBottom: '10px', fontSize: '11px', fontWeight: '800', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>TIPO DE USUARIO</label>
              <div style={{ display: 'flex', gap: '8px', padding: '4px', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
                <button
                  type="button"
                  onClick={() => setRole('vecino')}
                  style={{
                    flex: 1,
                    padding: '8px',
                    borderRadius: '8px',
                    backgroundColor: role === 'vecino' ? 'var(--blue-main)' : 'transparent',
                    color: role === 'vecino' ? 'white' : 'var(--text-secondary)',
                    fontWeight: '700',
                    fontSize: '13px'
                  }}
                >
                  Vecino
                </button>
                <button
                  type="button"
                  onClick={() => setRole('municipal')}
                  style={{
                    flex: 1,
                    padding: '8px',
                    borderRadius: '8px',
                    backgroundColor: role === 'municipal' ? 'var(--blue-main)' : 'transparent',
                    color: role === 'municipal' ? 'white' : 'var(--text-secondary)',
                    fontWeight: '700',
                    fontSize: '13px'
                  }}
                >
                  Municipal
                </button>
              </div>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '11px', fontWeight: '800', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Correo Electrónico</label>
              <input 
                type="email" 
                placeholder="ejemplo@correo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: '10px', fontSize: '14px' }}
              />
            </div>

            <div style={{ marginBottom: '24px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '11px', fontWeight: '800', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Contraseña</label>
              <input 
                type="password" 
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: '10px', fontSize: '14px' }}
              />
            </div>

            {error && <p style={{ color: 'var(--red)', fontSize: '12px', marginBottom: '16px', fontWeight: '500' }}>{error}</p>}

            <button
              type="submit"
              style={{
                width: '100%',
                padding: '14px',
                backgroundColor: 'var(--blue-main)',
                color: 'white',
                borderRadius: '12px',
                fontWeight: '700',
                fontSize: '15px',
                marginBottom: '20px',
                boxShadow: '0 4px 12px rgba(37, 99, 235, 0.2)'
              }}
            >
              Ingresar al Sistema
            </button>

            <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <a href="#" style={{ color: 'var(--blue-accent)', fontSize: '13px', fontWeight: '600' }}>¿Olvidaste tu contraseña?</a>
              <div style={{ position: 'relative', textAlign: 'center', margin: '8px 0' }}>
                <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: '1px', backgroundColor: 'var(--border)' }}></div>
                <span style={{ position: 'relative', padding: '0 12px', backgroundColor: 'var(--bg-card)', color: 'var(--text-muted)', fontSize: '11px', fontWeight: '700' }}>O</span>
              </div>
              <button
                type="button"
                onClick={() => navigate('/registro')}
                style={{ color: 'var(--text-secondary)', fontSize: '13px', fontWeight: '500' }}
              >
                ¿No tienes cuenta? <span style={{ color: 'var(--blue-accent)', fontWeight: '700' }}>Crea una nueva aquí</span>
              </button>
            </div>
          </form>
        </div>
      </div>

      <style>
        {`
          @media (max-width: 800px) {
            .desktop-visual { display: none !important; }
            div { grid-template-columns: 1fr !important; }
          }
        `}
      </style>
    </div>
  );
};

export default Login;
