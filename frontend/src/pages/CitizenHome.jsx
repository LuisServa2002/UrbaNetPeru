import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../components/Common';
import { REPORT_TYPES } from '../data/mockReports';
import { getCurrentUser, logout } from '../utils/storage';

const CitizenHome = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const data = getCurrentUser();
    if (!data || data.role !== 'vecino') {
      navigate('/login');
    } else {
      setUser(data);
    }
  }, [navigate]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleReportClick = (type) => {
    if (type.active) {
      navigate(`/reportar-${type.id}`);
    } else {
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-primary)', display: 'flex', flexDirection: 'column' }}>
      <Header user={user} onLogout={handleLogout} />
      
      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '60px 40px', width: '100%' }}>
        <div style={{ 
          backgroundColor: 'var(--bg-card)', 
          borderRadius: 'var(--radius-xl)', 
          padding: '48px', 
          border: '1px solid var(--border)',
          marginBottom: '48px',
          backgroundImage: 'linear-gradient(45deg, rgba(37, 99, 235, 0.05) 0%, transparent 100%)',
          position: 'relative',
          overflow: 'hidden'
        }} className="animate-fade">
          <div style={{ position: 'absolute', top: '-10%', right: '-5%', opacity: 0.1 }}>
             <svg width="300" height="300" viewBox="0 0 24 24" fill="none" stroke="var(--blue-accent)" strokeWidth="0.5"><path d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14h2M14 14h2M8 18h2M14 18h2"/></svg>
          </div>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '16px', color: 'white', letterSpacing: '-0.02em' }}>
              Hola, <span style={{ color: 'var(--blue-accent)' }}>{user?.name}</span>
            </h1>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', maxWidth: '600px', lineHeight: '1.6' }}>
              Tu aporte geolocalizado ayuda a que las cuadrillas municipales actúen con mayor eficacia. <span style={{ color: 'white', fontWeight: '700' }}>¿Qué problema deseas reportar hoy?</span>
            </p>
          </div>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', 
          gap: '32px' 
        }}>
          {REPORT_TYPES.map((type) => (
            <div 
              key={type.id}
              onClick={() => handleReportClick(type)}
              style={{
                backgroundColor: 'var(--bg-card)',
                padding: '32px',
                borderRadius: 'var(--radius-lg)',
                border: `1px solid ${type.active ? 'var(--border)' : 'var(--border-light)'}`,
                cursor: 'pointer',
                opacity: type.active ? 1 : 0.6,
                position: 'relative',
                transition: 'var(--transition)',
                display: 'flex',
                flexDirection: 'column',
                gap: '20px'
              }}
              onMouseEnter={(e) => {
                if (type.active) {
                  e.currentTarget.style.transform = 'translateY(-10px)';
                  e.currentTarget.style.borderColor = 'var(--blue-main)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
                  e.currentTarget.style.backgroundColor = 'var(--bg-card-hover)';
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'none';
                e.currentTarget.style.borderColor = type.active ? 'var(--border)' : 'var(--border-light)';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.backgroundColor = 'var(--bg-card)';
              }}
            >
              <div style={{ width: '56px', height: '56px', borderRadius: '16px', backgroundColor: type.active ? 'var(--blue-soft)' : 'rgba(156, 163, 175, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', color: type.active ? 'var(--blue-accent)' : 'var(--gray)' }}>
                {type.icon}
              </div>
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: 'white', marginBottom: '8px' }}>{type.title}</h3>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.5' }}>Colabora con el mantenimiento urbano de tu sector.</p>
                {!type.active && (
                  <span style={{ 
                    position: 'absolute', 
                    top: '24px', 
                    right: '24px',
                    fontSize: '10px',
                    backgroundColor: 'rgba(156, 163, 175, 0.05)',
                    padding: '4px 10px',
                    borderRadius: '20px',
                    color: 'var(--text-muted)',
                    fontWeight: '800',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    border: '1px solid var(--border)'
                  }}>
                    Próximamente
                  </span>
                )}
              </div>
              
              {type.active && (
                <button style={{
                  marginTop: 'auto',
                  padding: '12px',
                  backgroundColor: 'var(--blue-main)',
                  color: 'white',
                  borderRadius: '12px',
                  fontSize: '14px',
                  fontWeight: '700',
                  boxShadow: '0 4px 12px rgba(37, 99, 235, 0.2)'
                }}>
                  Iniciar Reporte
                </button>
              )}
            </div>
          ))}
        </div>

        <div style={{ marginTop: '60px', textAlign: 'center', padding: '32px', borderTop: '1px solid var(--border)' }}>
          <button 
            onClick={() => navigate('/mis-reportes')}
            style={{ 
              color: 'var(--blue-accent)', 
              fontSize: '14px', 
              fontWeight: '700',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>
            Revisar historial de mis reportes
          </button>
        </div>
      </main>

      {showToast && (
        <div style={{
          position: 'fixed',
          bottom: '24px',
          left: '50%',
          transform: 'translateX(-50%)',
          backgroundColor: 'var(--bg-card)',
          border: '1px solid var(--border)',
          padding: '12px 24px',
          borderRadius: 'var(--radius-md)',
          boxShadow: 'var(--shadow)',
          zIndex: 1000,
          color: 'var(--blue-accent)',
          animation: 'fadeIn 0.3s ease'
        }}>
          Esta funcionalidad estará disponible en una próxima versión.
        </div>
      )}
    </div>
  );
};

export default CitizenHome;
