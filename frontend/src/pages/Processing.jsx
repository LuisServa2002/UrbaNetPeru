import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { saveReport } from '../utils/storage';

const Processing = () => {
  const navigate = useNavigate();
  const [dots, setDots] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => prev.length >= 3 ? '' : prev + '.');
    }, 500);

    const timer = setTimeout(() => {
      const pending = localStorage.getItem('pending_report');
      if (pending) {
        saveReport(JSON.parse(pending));
        navigate('/confirmacion');
      } else {
        navigate('/inicio');
      }
    }, 3500);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [navigate]);

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'var(--bg-primary)',
      padding: '24px'
    }}>
      <div style={{
        maxWidth: '450px',
        width: '100%',
        backgroundColor: 'var(--bg-card)',
        padding: '60px 40px',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border)',
        textAlign: 'center',
        boxShadow: 'var(--shadow)'
      }}>
        {/* Animated circle loader */}
        <div style={{
          width: '80px',
          height: '80px',
          border: '4px solid var(--border)',
          borderTopColor: 'var(--blue-main)',
          borderRadius: '50%',
          margin: '0 auto 32px',
          animation: 'spin 1s linear infinite'
        }} />

        <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '16px' }}>
          Analizando reporte{dots}
        </h2>
        
        <p style={{ color: 'var(--text-secondary)', marginBottom: '12px' }}>
          Estamos analizando la imagen y registrando tu reporte en nuestro sistema.
        </p>
        
        <div style={{
          padding: '12px',
          backgroundColor: 'rgba(56, 189, 248, 0.1)',
          borderRadius: 'var(--radius-sm)',
          fontSize: '0.85rem',
          color: 'var(--blue-accent)',
          border: '1px solid rgba(56, 189, 248, 0.2)'
        }}>
          La clasificación de gravedad será estimada automáticamente por nuestra IA.
        </div>
      </div>

      <style>
        {`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
};

export default Processing;
