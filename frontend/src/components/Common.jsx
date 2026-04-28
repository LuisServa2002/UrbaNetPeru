import React from 'react';

export const Badge = ({ type, text }) => {
  const styles = {
    padding: '4px 10px',
    borderRadius: '6px',
    fontSize: '10px',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px'
  };

  const variants = {
    'Crítico': { backgroundColor: 'var(--red-soft)', color: 'var(--red)' },
    'Moderado': { backgroundColor: 'var(--yellow-soft)', color: 'var(--yellow)' },
    'Leve': { backgroundColor: 'var(--green-soft)', color: 'var(--green)' },
    'No determinada': { backgroundColor: 'rgba(156, 163, 175, 0.1)', color: 'var(--gray)' },
    'Recibido': { backgroundColor: 'var(--blue-soft)', color: 'var(--blue-accent)' },
    'En revisión': { backgroundColor: 'rgba(148, 163, 184, 0.1)', color: '#94a3b8' },
    'En proceso': { backgroundColor: 'var(--blue-soft)', color: 'var(--blue-accent)' },
    'Resuelto': { backgroundColor: 'var(--green-soft)', color: 'var(--green)' },
    'Rechazado': { backgroundColor: 'var(--red-soft)', color: 'var(--red)' },
  };

  const activeVariant = variants[text] || variants['No determinada'];

  return (
    <span style={{ ...styles, ...activeVariant }}>
      <span style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: activeVariant.color }}></span>
      {text}
    </span>
  );
};

export const Header = ({ user, onLogout }) => {
  return (
    <header style={{
      height: '64px',
      borderBottom: '1px solid var(--border)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 32px',
      backgroundColor: 'var(--bg-primary)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      backdropFilter: 'blur(8px)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ 
          width: '32px', 
          height: '32px', 
          borderRadius: 'var(--radius-sm)', 
          backgroundColor: 'var(--blue-main)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white'
        }}>
           <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14h2M14 14h2M8 18h2M14 18h2"/></svg>
        </div>
        <div style={{ fontSize: '1.25rem', fontWeight: '800', color: 'white', letterSpacing: '-0.025em' }}>
          Urbanet<span style={{ color: 'var(--blue-accent)' }}>Peru</span>
        </div>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 12px', borderRadius: '20px', backgroundColor: 'rgba(30, 41, 59, 0.5)', border: '1px solid var(--border)' }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--green)' }}></span>
          <span style={{ color: 'var(--text-secondary)', fontSize: '12px', fontWeight: '500' }}>
            {user?.name || 'Usuario'}
          </span>
        </div>
        <button 
          onClick={onLogout}
          style={{
            padding: '8px 16px',
            borderRadius: 'var(--radius-sm)',
            color: 'var(--text-secondary)',
            fontSize: '13px',
            fontWeight: '600',
            border: '1px solid var(--border)',
            backgroundColor: 'transparent'
          }}
          onMouseEnter={(e) => { e.target.style.backgroundColor = 'var(--bg-card)'; e.target.style.color = 'white'; }}
          onMouseLeave={(e) => { e.target.style.backgroundColor = 'transparent'; e.target.style.color = 'var(--text-secondary)'; }}
        >
          Cerrar Sesión
        </button>
      </div>
    </header>
  );
};

export const StatCard = ({ title, value, color }) => (
  <div style={{
    backgroundColor: 'var(--bg-card)',
    padding: '20px',
    borderRadius: 'var(--radius-lg)',
    border: '1px solid var(--border)',
    flex: 1,
    minWidth: '200px',
    transition: 'var(--transition)'
  }}>
    <div style={{ color: 'var(--text-secondary)', fontSize: '10px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>{title}</div>
    <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
      <div style={{ fontSize: '28px', fontWeight: '800', color: color || 'var(--text-primary)', letterSpacing: '-0.02em' }}>{value}</div>
      <div style={{ fontSize: '10px', color: color || 'var(--blue-accent)', opacity: 0.8, fontWeight: '700' }}>ACTIVE</div>
    </div>
  </div>
);

export const MockMap = ({ height = '300px', pins = [], onPinClick, onMapClick }) => {
  return (
    <div 
      onClick={(e) => {
        if (onMapClick) {
          const rect = e.currentTarget.getBoundingClientRect();
          const x = ((e.clientX - rect.left) / rect.width) * 100;
          const y = ((e.clientY - rect.top) / rect.height) * 100;
          onMapClick({ x, y });
        }
      }}
      style={{
        height,
        width: '100%',
        backgroundColor: '#090e1a',
        borderRadius: 'var(--radius-lg)',
        position: 'relative',
        overflow: 'hidden',
        backgroundImage: 'radial-gradient(rgba(38, 52, 73, 0.4) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
        cursor: 'crosshair',
        border: '1px solid var(--border)',
        boxShadow: 'inset 0 0 100px rgba(0,0,0,0.5)'
      }}
    >
      <svg width="100%" height="100%" opacity="0.1" style={{ position: 'absolute', top: 0, left: 0 }}>
        <path d="M50 100 L150 50 L300 80 L500 20 L750 120 L850 350 L600 500 L300 450 L50 400 Z" fill="var(--blue-main)" />
        <line x1="0" y1="20%" x2="100%" y2="80%" stroke="var(--border)" strokeWidth="1" />
        <line x1="30%" y1="0" x2="35%" y2="100%" stroke="var(--border)" strokeWidth="1" />
        <line x1="70%" y1="0" x2="65%" y2="100%" stroke="var(--border)" strokeWidth="1" />
      </svg>
      
      {pins.map((pin, index) => (
        <div 
          key={pin.id || index}
          onClick={(e) => { e.stopPropagation(); onPinClick && onPinClick(pin); }}
          style={{
            position: 'absolute',
            left: `${pin.coords?.x || (pin.coords?.lng ? (pin.coords.lng + 77.1)*1000 : 50)}%`,
            top: `${pin.coords?.y || (pin.coords?.lat ? (-pin.coords.lat - 12)*1000 : 50)}%`,
            width: '14px',
            height: '14px',
            borderRadius: '50%',
            backgroundColor: pin.severity === 'Crítico' ? 'var(--red)' : 
                             pin.severity === 'Moderado' ? 'var(--yellow)' : 
                             pin.severity === 'Leve' ? 'var(--green)' : 'var(--gray)',
            border: '2px solid white',
            boxShadow: `0 0 12px ${pin.severity === 'Crítico' ? 'rgba(239, 68, 68, 0.6)' : 'rgba(0,0,0,0.5)'}`,
            transform: 'translate(-50%, -50%)',
            cursor: 'pointer',
            transition: 'var(--transition)'
          }}
          title={pin.address}
        />
      ))}
      
      <div style={{ position: 'absolute', top: '16px', left: '16px', padding: '8px 12px', background: 'rgba(15, 23, 42, 0.8)', border: '1px solid var(--border)', backdropFilter: 'blur(4px)', fontSize: '10px', fontWeight: 'bold', borderRadius: '8px', color: 'white' }}>
        GEOLOCALIZACIÓN MUNICIPAL
      </div>
    </div>
  );
};
