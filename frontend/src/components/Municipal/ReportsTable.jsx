import React from 'react';
import { Badge } from '../Common';

const ReportsTable = ({ reports, onSelectReport }) => {
  if (reports.length === 0) {
    return (
      <div style={{ padding: '60px', textAlign: 'center', color: 'var(--text-muted)' }}>
        <p style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '8px' }}>No se encontraron reportes</p>
        <p style={{ fontSize: '0.9rem' }}>Ajusta los filtros para ver otros resultados.</p>
      </div>
    );
  }

  return (
    <div style={{ maxHeight: '600px', overflowY: 'auto', position: 'relative' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead style={{ position: 'sticky', top: 0, zIndex: 10, backgroundColor: 'var(--bg-card)' }}>
          <tr style={{ borderBottom: '1px solid var(--border)', backgroundColor: 'rgba(15, 23, 42, 0.9)', backdropFilter: 'blur(8px)' }}>
            <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '800', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Código ID</th>
            <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '800', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Fecha de Ingreso</th>
            <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '800', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Distrito / Sector</th>
            <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '800', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Nivel Gravedad</th>
            <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '800', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Estado Gestión</th>
            <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '800', color: 'var(--text-muted)', textTransform: 'uppercase', textAlign: 'right' }}>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {reports.map((report) => (
            <tr 
              key={report.id} 
              style={{ borderBottom: '1px solid var(--border)', transition: 'background 0.2s' }} 
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.02)'} 
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
            >
              <td style={{ padding: '16px 24px', fontWeight: '700', color: 'white', fontSize: '13px', fontFamily: 'monospace' }}>{report.id}</td>
              <td style={{ padding: '16px 24px', fontSize: '13px' }}>{new Date(report.createdAt).toLocaleDateString()}</td>
              <td style={{ padding: '16px 24px', fontSize: '13px' }}>{report.distrito}</td>
              <td style={{ padding: '16px 24px' }}><Badge text={report.severity} /></td>
              <td style={{ padding: '16px 24px' }}><Badge text={report.status} /></td>
              <td style={{ padding: '16px 24px', textAlign: 'right' }}>
                <button 
                  onClick={() => onSelectReport(report)}
                  style={{ 
                    padding: '6px 12px', 
                    color: 'var(--blue-accent)', 
                    background: 'var(--blue-soft)', 
                    borderRadius: '6px', 
                    fontSize: '12px', 
                    fontWeight: '700', 
                    border: '1px solid rgba(56, 189, 248, 0.2)',
                    cursor: 'pointer'
                  }}
                >
                  Gestionar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ReportsTable;
