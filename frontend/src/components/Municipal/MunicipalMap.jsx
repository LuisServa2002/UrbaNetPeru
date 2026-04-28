import React from 'react';
import { MockMap } from '../Common';
import FiltersPanel from './FiltersPanel';

const MunicipalMap = ({ reports, filters, onFilterChange, onResetFilters, onSelectReport }) => {
  return (
    <div className="animate-fade">
      <div style={{ marginBottom: '32px' }}>
        <h2 style={{ fontSize: '1.75rem', fontWeight: '800', color: 'white', letterSpacing: '-0.02em', marginBottom: '8px' }}>Mapa de reportes</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Visualización geográfica de incidencias registradas.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '24px', minHeight: '650px' }}>
        <div style={{ backgroundColor: 'var(--bg-card)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)', padding: '24px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h3 style={{ fontSize: '14px', fontWeight: '800', color: 'white', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Centro de Control Visual</h3>
                <div style={{ display: 'flex', gap: '8px' }}>
                    <button style={{ padding: '6px 12px', background: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: '8px', fontSize: '11px', color: 'var(--text-secondary)', cursor: 'pointer' }}>Satélite</button>
                    <button style={{ padding: '6px 12px', background: 'var(--blue-main)', border: 'none', borderRadius: '8px', fontSize: '11px', color: 'white', fontWeight: '600', cursor: 'pointer' }}>Calle</button>
                </div>
            </div>
            
            <div style={{ flex: 1, borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--border)' }}>
                <MockMap height="100%" pins={reports} onPinClick={onSelectReport} />
            </div>
            
            <div style={{ display: 'flex', gap: '24px', marginTop: '20px', padding: '12px', backgroundColor: 'rgba(15, 23, 42, 0.4)', borderRadius: '12px', border: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px', color: 'var(--text-secondary)', fontWeight: '600' }}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--red)' }}></span> Crítico
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px', color: 'var(--text-secondary)', fontWeight: '600' }}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--yellow)' }}></span> Moderado
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px', color: 'var(--text-secondary)', fontWeight: '600' }}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--green)' }}></span> Leve
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px', color: 'var(--text-secondary)', fontWeight: '600' }}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--gray)' }}></span> No determinada
                </div>
            </div>
        </div>

        <div>
            <FiltersPanel 
                filters={filters} 
                onFilterChange={onFilterChange} 
                onReset={onResetFilters}
            />
        </div>
      </div>
    </div>
  );
};

export default MunicipalMap;
