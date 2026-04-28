import React from 'react';
import { Badge, MockMap } from '../Common';

const ReportModal = ({ report, onClose, onStatusChange }) => {
  if (!report) return null;

  return (
    <div style={{ 
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
      backgroundColor: 'rgba(0,0,0,0.85)', display: 'flex', 
      alignItems: 'center', justifyContent: 'center', zIndex: 3000, 
      padding: '24px', backdropFilter: 'blur(4px)'
    }}>
      <div style={{ 
        backgroundColor: 'var(--bg-card)', 
        width: '100%', maxWidth: '960px', 
        maxHeight: '90vh', overflowY: 'auto', 
        borderRadius: '24px', 
        border: '1px solid var(--border)', 
        display: 'grid', gridTemplateColumns: '1.2fr 1fr', 
        gap: '40px', padding: '40px',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
      }} className="animate-fade">
        {/* Modal Left: Media */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
             <div>
                <h2 style={{ fontSize: '1.75rem', fontWeight: '800', color: 'white', letterSpacing: '-0.02em', marginBottom: '8px' }}>{report.id}</h2>
                <div style={{ display: 'flex', gap: '8px' }}>
                    <Badge text={report.severity} />
                    <Badge text={report.status} />
                </div>
             </div>
          </div>
          
          <div style={{ position: 'relative', marginBottom: '24px' }}>
            <img 
                src={report.imageUrl || "https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?q=80&w=800&auto=format&fit=crop"} 
                alt="Report" 
                style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '16px', border: '1px solid var(--border)' }} 
            />
            <div style={{ position: 'absolute', bottom: '12px', right: '12px', backgroundColor: 'rgba(15, 23, 42, 0.8)', padding: '6px 12px', borderRadius: '8px', fontSize: '11px', color: 'white', fontWeight: '600' }}>
                Evidencia fotográfica
            </div>
          </div>

          <div style={{ height: '220px', borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--border)' }}>
             <MockMap height="100%" pins={[report]} />
          </div>
        </div>

        {/* Modal Right: Details & Action */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '11px', fontWeight: '800', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '12px' }}>UBICACIÓN Y DISTRITO</label>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '10px', backgroundColor: 'var(--bg-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--blue-accent)' }}>
                    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                </div>
                <div>
                    <p style={{ color: 'white', fontWeight: '600', fontSize: '14px' }}>{report.address || "Dirección no disponible"}</p>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>{report.distrito}</p>
                </div>
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '11px', fontWeight: '800', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '12px' }}>DESCRIPCIÓN DEL CIUDADANO</label>
            <div style={{ backgroundColor: 'rgba(15, 23, 42, 0.4)', padding: '20px', borderRadius: '16px', border: '1px solid var(--border)', fontSize: '14px', lineHeight: '1.6', color: 'var(--text-secondary)' }}>
              {report.description || "El ciudadano no proporcionó una descripción adicional para este reporte."}
            </div>
          </div>

          <div style={{ marginTop: 'auto' }}>
            <label style={{ display: 'block', fontSize: '11px', fontWeight: '800', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '12px' }}>GESTIONAR ESTADO DE INCIDENCIA</label>
            <select 
              value={report.status}
              onChange={(e) => onStatusChange(report.id, e.target.value)}
              style={{ backgroundColor: 'var(--bg-secondary)', color: 'white', borderRadius: '12px', border: '1px solid var(--border)', padding: '12px', width: '100%', marginBottom: '24px' }}
            >
              <option>Recibido</option>
              <option>En revisión</option>
              <option>En proceso</option>
              <option>Resuelto</option>
              <option>Rechazado</option>
            </select>
            
            <div style={{ display: 'flex', gap: '16px' }}>
              <button 
                onClick={onClose}
                style={{ flex: 1, padding: '14px', border: '1px solid var(--border)', borderRadius: '14px', backgroundColor: 'transparent', color: 'var(--text-secondary)', fontWeight: '700', fontSize: '14px', cursor: 'pointer' }}
              >
                Cancelar
              </button>
              <button 
                onClick={onClose}
                style={{ flex: 1, padding: '14px', backgroundColor: 'var(--blue-main)', color: 'white', borderRadius: '14px', fontWeight: '700', fontSize: '14px', border: 'none', boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)', cursor: 'pointer' }}
              >
                Guardar cambios
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportModal;
