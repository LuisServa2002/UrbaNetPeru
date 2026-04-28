import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header, Badge } from '../components/Common';
import { getStoredReports, getCurrentUser, logout } from '../utils/storage';
import { MOCK_REPORTS } from '../data/mockReports';

const MyReports = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [reports, setReports] = useState([]);

  useEffect(() => {
    const data = getCurrentUser();
    if (!data || data.role !== 'vecino') {
      navigate('/login');
    } else {
      setUser(data);
      // Combine mock and stored reports for demo
      const stored = getStoredReports();
      setReports([...stored, ...MOCK_REPORTS.slice(0, 2)]);
    }
  }, [navigate]);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-primary)' }}>
      <Header user={user} onLogout={() => { logout(); navigate('/login'); }} />
      
      <main style={{ maxWidth: '1000px', margin: '20px auto', padding: '0 24px' }}>
        <div style={{ marginBottom: '24px' }}>
          <button 
            onClick={() => navigate('/inicio')}
            style={{ 
              color: 'var(--text-secondary)', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px',
              fontSize: '13px',
              fontWeight: '700',
              padding: '8px 12px',
              borderRadius: '8px',
              backgroundColor: 'rgba(255,255,255,0.03)',
              border: '1px solid var(--border)',
              cursor: 'pointer'
            }}
          >
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 12H3m0 0l6-6m-6 6l6 6"/></svg>
            Volver al menú principal
          </button>
        </div>

        <div style={{ marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '1.75rem', fontWeight: '800', color: 'white', letterSpacing: '-0.02em' }}>Mis Reportes</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Historial de incidencias enviadas a UrbanetPeru</p>
          </div>
          <button 
            onClick={() => navigate('/inicio')}
            style={{ 
              padding: '10px 20px', 
              backgroundColor: 'var(--blue-main)', 
              color: 'white', 
              borderRadius: '12px', 
              fontWeight: '700',
              fontSize: '14px',
              boxShadow: '0 4px 12px rgba(37, 99, 235, 0.2)',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            Ir al menú principal
          </button>
        </div>

        {reports.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '100px', backgroundColor: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)' }}>
            <p style={{ color: 'var(--text-secondary)' }}>No tienes reportes registrados aún.</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: '16px' }}>
            {reports.map((report) => (
              <div 
                key={report.id}
                style={{ 
                  backgroundColor: 'var(--bg-card)', 
                  padding: '20px', 
                  borderRadius: 'var(--radius-md)', 
                  border: '1px solid var(--border)',
                  display: 'grid',
                  gridTemplateColumns: '80px 1fr auto auto',
                  alignItems: 'center',
                  gap: '24px'
                }}
                className="report-item"
              >
                <img 
                  src={report.imageUrl} 
                  alt="Reporte" 
                  style={{ width: '80px', height: '60px', objectFit: 'cover', borderRadius: '4px' }}
                />
                <div>
                  <h4 style={{ fontWeight: '600' }}>{report.id}</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', maxWidth: '400px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {report.address}
                  </p>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{new Date(report.createdAt).toLocaleDateString()}</p>
                </div>
                <div>
                  <Badge text={report.severity} />
                </div>
                <div style={{ textAlign: 'right', display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <Badge text={report.status} />
                  <button style={{ color: 'var(--blue-accent)', fontSize: '0.85rem' }}>Ver detalle</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <style>
        {`
          @media (max-width: 768px) {
            .report-item {
              grid-template-columns: 1fr !important;
              text-align: center;
              justify-items: center;
            }
            .report-item img { width: 100%; height: 150px; }
          }
        `}
      </style>
    </div>
  );
};

export default MyReports;
