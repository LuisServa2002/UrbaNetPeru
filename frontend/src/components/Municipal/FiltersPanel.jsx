import React from 'react';
import { DISTRITOS } from '../../data/mockReports';

const FiltersPanel = ({ filters, onFilterChange, onReset, showDate = true }) => {
  return (
    <div style={{ backgroundColor: 'var(--bg-card)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ padding: '20px', borderBottom: '1px solid var(--border)' }}>
        <h3 style={{ fontSize: '14px', fontWeight: '800', color: 'white', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Filtros de Sistema</h3>
      </div>
      <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px', flex: 1, overflowY: 'auto' }}>
        {showDate && (
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '11px', fontWeight: '800', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Distrito / Sector</label>
            <select value={filters.distrito || 'Todos'} onChange={(e) => onFilterChange('distrito', e.target.value)} style={{ backgroundColor: 'var(--bg-secondary)', borderRadius: '10px' }}>
              <option>Todos</option>
              {DISTRITOS.map(d => <option key={d}>{d}</option>)}
            </select>
          </div>
        )}
        
        <div>
          <label style={{ display: 'block', marginBottom: '8px', fontSize: '11px', fontWeight: '800', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Gravedad</label>
          <select value={filters.severity} onChange={(e) => onFilterChange('severity', e.target.value)} style={{ backgroundColor: 'var(--bg-secondary)', borderRadius: '10px' }}>
            <option>Todas</option>
            <option>Crítico</option>
            <option>Moderado</option>
            <option>Leve</option>
            <option>No determinada</option>
          </select>
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '8px', fontSize: '11px', fontWeight: '800', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Estado de Gestión</label>
          <select value={filters.status} onChange={(e) => onFilterChange('status', e.target.value)} style={{ backgroundColor: 'var(--bg-secondary)', borderRadius: '10px' }}>
            <option>Todos</option>
            <option>Recibido</option>
            <option>En revisión</option>
            <option>En proceso</option>
            <option>Resuelto</option>
            <option>Rechazado</option>
          </select>
        </div>

        <button 
          onClick={onReset}
          style={{ 
            marginTop: 'auto', 
            padding: '12px', 
            border: '1px solid var(--border)', 
            borderRadius: '12px', 
            fontSize: '12px', 
            fontWeight: '700', 
            color: 'var(--text-secondary)',
            backgroundColor: 'transparent',
            transition: 'var(--transition)',
            cursor: 'pointer'
          }}
          onMouseEnter={(e) => e.target.style.background = 'rgba(255,255,255,0.05)'}
          onMouseLeave={(e) => e.target.style.background = 'transparent'}
        >
          Limpiar Filtros
        </button>
      </div>
    </div>
  );
};

export default FiltersPanel;
