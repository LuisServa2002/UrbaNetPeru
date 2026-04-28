import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Badge, MockMap } from '../components/Common';

const Confirmation = () => {
  const navigate = useNavigate();
  const [report, setReport] = useState(null);

  useEffect(() => {
    const pending = localStorage.getItem('pending_report');
    if (pending) {
      setReport(JSON.parse(pending));
    } else {
      navigate('/inicio');
    }
  }, [navigate]);

  if (!report) return null;

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-primary)', padding: '60px 24px' }}>
      <main style={{ maxWidth: '800px', margin: '0 auto' }} className="animate-fade">
        <div style={{ 
          backgroundColor: 'var(--bg-card)', 
          borderRadius: 'var(--radius-lg)', 
          border: '1px solid var(--border)',
          overflow: 'hidden',
          boxShadow: 'var(--shadow)'
        }}>
          <div style={{ 
            padding: '40px', 
            textAlign: 'center', 
            backgroundColor: 'rgba(34, 197, 94, 0.1)',
            borderBottom: '1px solid var(--border)'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '16px' }}>✅</div>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 'bold', color: 'var(--green)', marginBottom: '8px' }}>
              Reporte enviado correctamente
            </h2>
            <p style={{ color: 'var(--text-secondary)' }}>ID del reporte: <strong>{report.id}</strong></p>
          </div>

          <div style={{ padding: '40px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
              <div>
                <div style={{ marginBottom: '24px' }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>GRAVEDAD DETECTADA POR IA</label>
                  <Badge text={report.severity} />
                </div>
                <div style={{ marginBottom: '24px' }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>ESTADO INICIAL</label>
                  <Badge text="Recibido" />
                </div>
                <div style={{ marginBottom: '24px' }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>DIRECCIÓN</label>
                  <p style={{ fontSize: '1rem' }}>{report.address}</p>
                </div>
                <div style={{ padding: '16px', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', fontSize: '0.85rem' }}>
                  {report.severity === 'Crítico' && "Este reporte será priorizado por su nivel de gravedad."}
                  {report.severity === 'Moderado' && "Este reporte será revisado para programación de atención."}
                  {report.severity === 'Leve' && "El reporte fue registrado para seguimiento municipal."}
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>FOTO DEL REPORTE</label>
                  <img src={report.imageUrl} alt="Reporte" style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>UBICACIÓN EN MAPA</label>
                  <MockMap height="150px" pins={[report]} />
                </div>
              </div>
            </div>
            <div style={{ marginTop: '48px', display: 'flex', gap: '16px', justifyContent: 'center' }}>
              <button 
                onClick={() => {
                  localStorage.removeItem('pending_report');
                  navigate('/inicio');
                }}
                style={{ padding: '12px 24px', backgroundColor: 'var(--blue-main)', color: 'white', borderRadius: 'var(--radius-sm)', fontWeight: '600' }}
              >
                Realizar otro reporte
              </button>
              <button onClick={() => navigate('/mis-reportes')} style={{ padding: '12px 24px', border: '1px solid var(--border)', color: 'var(--text-secondary)', borderRadius: 'var(--radius-sm)' }}>
                Ver mis reportes
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Confirmation;
