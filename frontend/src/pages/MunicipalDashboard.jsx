import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCurrentUser, logout, getStoredReports, updateReportStatus } from '../utils/storage';
import { MOCK_REPORTS } from '../data/mockReports';

// New Components
import MunicipalDashboardView from '../components/Municipal/MunicipalDashboardView';
import MunicipalReports from '../components/Municipal/MunicipalReports';
import MunicipalMap from '../components/Municipal/MunicipalMap';
import MunicipalStats from '../components/Municipal/MunicipalStats';
import ReportModal from '../components/Municipal/ReportModal';

const MunicipalDashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [reports, setReports] = useState([]);
  const [selectedReport, setSelectedReport] = useState(null);
  
  // Filtering & Context
  const [currentMonth, setCurrentMonth] = useState({ month: 3, year: 2026 }); // Default April 2026
  const [filters, setFilters] = useState({ 
    severity: 'Todas', 
    status: 'Todos', 
    distrito: 'Todos' 
  });

  const [toast, setToast] = useState(null);

  useEffect(() => {
    const data = getCurrentUser();
    if (!data || data.role !== 'municipal') {
      navigate('/login');
    } else {
      setUser(data);
      const stored = getStoredReports();
      // Combine properly: reports in storage should take precedence if IDs match mockups
      // But for simulated MVP, let's just use a local state for the session
      setReports([...stored, ...MOCK_REPORTS]);
    }
  }, [navigate]);

  const handleStatusChange = (id, newStatus) => {
    // Update local state for immediate feedback across sections
    setReports(prev => prev.map(r => r.id === id ? { ...r, status: newStatus } : r));
    
    // Also try to persist if it's in storage
    updateReportStatus(id, newStatus);
    
    // Show toast
    setToast('Estado del reporte actualizado correctamente.');
    setTimeout(() => setToast(null), 3000);
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters({ severity: 'Todas', status: 'Todos', distrito: 'Todos' });
  };

  // Logic to filter reports for current context
  const filteredReports = reports.filter(r => {
    const rDate = new Date(r.createdAt);
    const matchMonth = rDate.getMonth() === currentMonth.month && rDate.getFullYear() === currentMonth.year;
    const matchSeverity = filters.severity === 'Todas' || r.severity === filters.severity;
    const matchStatus = filters.status === 'Todos' || r.status === filters.status;
    const matchDistrito = filters.distrito === 'Todos' || r.distrito === filters.distrito;
    
    return matchMonth && matchSeverity && matchStatus && matchDistrito;
  });

  const stats = {
    total: filteredReports.length,
    criticos: filteredReports.filter(r => r.severity === 'Crítico').length,
    revision: filteredReports.filter(r => r.status === 'Recibido' || r.status === 'En revisión').length,
    resueltos: filteredReports.filter(r => r.status === 'Resuelto').length
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <MunicipalDashboardView 
            currentMonth={currentMonth}
            onMonthChange={setCurrentMonth}
            stats={stats}
            filteredReports={filteredReports}
            onSelectReport={setSelectedReport}
            filters={filters}
            onFilterChange={handleFilterChange}
            onResetFilters={resetFilters}
          />
        );
      case 'map':
        return (
          <MunicipalMap 
            reports={filteredReports}
            filters={filters}
            onFilterChange={handleFilterChange}
            onResetFilters={resetFilters}
            onSelectReport={setSelectedReport}
          />
        );
      case 'reports':
        return (
          <MunicipalReports 
            currentMonth={currentMonth}
            onMonthChange={setCurrentMonth}
            stats={stats}
            reports={filteredReports}
            onSelectReport={setSelectedReport}
            filters={filters}
            onFilterChange={handleFilterChange}
            onResetFilters={resetFilters}
          />
        );
      case 'stats':
        return (
          <MunicipalStats 
            currentMonth={currentMonth}
            onMonthChange={setCurrentMonth}
            reports={filteredReports}
            filters={filters}
            onFilterChange={handleFilterChange}
            onResetFilters={resetFilters}
          />
        );
      default:
        return null;
    }
  };

  const NavItem = ({ id, label, icon }) => {
    const isActive = activeTab === id;
    return (
      <button 
        onClick={() => setActiveTab(id)}
        style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '12px', 
          padding: '12px 16px', 
          borderRadius: '12px', 
          backgroundColor: isActive ? 'rgba(37, 99, 235, 0.1)' : 'transparent', 
          color: isActive ? 'var(--blue-accent)' : 'var(--text-secondary)', 
          border: isActive ? '1px solid rgba(37, 99, 235, 0.2)' : '1px solid transparent',
          fontWeight: isActive ? '700' : '500',
          fontSize: '14px',
          width: '100%',
          textAlign: 'left',
          cursor: 'pointer',
          transition: 'var(--transition)'
        }}
      >
        {icon}
        {label}
      </button>
    );
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--bg-primary)' }}>
      {/* Sidebar */}
      <aside style={{
        width: sidebarOpen ? '260px' : '0',
        backgroundColor: 'var(--bg-secondary)',
        borderRight: '1px solid var(--border)',
        transition: 'var(--transition)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        position: 'fixed',
        height: '100vh',
        zIndex: 1000
      }}>
        <div style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: '8px', backgroundColor: 'var(--blue-main)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14h2M14 14h2M8 18h2M14 18h2"/></svg>
          </div>
          <span style={{ fontSize: '1.25rem', fontWeight: '800', color: 'white', letterSpacing: '-0.025em' }}>Urbanet<span style={{ color: 'var(--blue-accent)' }}>Peru</span></span>
        </div>
        
        <nav style={{ padding: '24px 16px', flex: 1, display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <NavItem 
            id="dashboard" 
            label="Dashboard" 
            icon={<svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>} 
          />
          <NavItem 
            id="map" 
            label="Mapa de reportes" 
            icon={<svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"/></svg>} 
          />
          <NavItem 
            id="reports" 
            label="Reportes" 
            icon={<svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>} 
          />
          <NavItem 
            id="stats" 
            label="Estadísticas" 
            icon={<svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>} 
          />
        </nav>
        
        <div style={{ padding: '16px', borderTop: '1px solid var(--border)' }}>
          <div style={{ padding: '12px', borderRadius: '12px', backgroundColor: 'rgba(30, 41, 59, 0.4)', display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--blue-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: 'bold', color: 'var(--blue-accent)' }}>TM</div>
            <div style={{ flex: 1, overflow: 'hidden' }}>
              <p style={{ fontSize: '13px', fontWeight: '600', color: 'white', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.name || 'Agente Municipal'}</p>
              <p style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Gestión de Vías</p>
            </div>
          </div>
          <button 
            onClick={() => { logout(); navigate('/login'); }}
            style={{ width: '100%', padding: '10px', backgroundColor: 'rgba(239, 68, 68, 0.1)', color: 'var(--red)', borderRadius: '10px', border: '1px solid rgba(239, 68, 68, 0.2)', fontSize: '12px', fontWeight: '700', cursor: 'pointer' }}
          >
            Cerrar Sesión
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ 
        flex: 1, 
        marginLeft: sidebarOpen ? '260px' : '0', 
        transition: 'var(--transition)',
        display: 'flex',
        flexDirection: 'column'
      }}>
        {/* Header */}
        <header style={{ height: '64px', backgroundColor: 'var(--bg-primary)', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <button onClick={() => setSidebarOpen(!sidebarOpen)} style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', background: 'none', border: 'none', cursor: 'pointer' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
            </button>
            <h1 style={{ fontSize: '1.1rem', fontWeight: '700', color: 'white', letterSpacing: '-0.01em' }}>Centro de Control de UrbanetPeru</h1>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
             <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 12px', borderRadius: '20px', backgroundColor: 'rgba(30, 41, 59, 0.4)', border: '1px solid var(--border)', fontSize: '12px', fontWeight: '500' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--green)' }}></span>
              Sistema Operativo
            </div>
            <button style={{ color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer' }}>
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>
            </button>
          </div>
        </header>

        {/* Content Area */}
        <div style={{ padding: '32px', maxWidth: '1400px', margin: '0 auto', width: '100%' }}>
            {renderContent()}
        </div>

        {/* Toast Notification */}
        {toast && (
          <div style={{ 
            position: 'fixed', bottom: '32px', right: '32px', 
            backgroundColor: '#059669', color: 'white', padding: '16px 24px', 
            borderRadius: '12px', fontWeight: '700', fontSize: '14px', zIndex: 5000,
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
            display: 'flex', alignItems: 'center', gap: '12px'
          }} className="animate-fade">
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 13l4 4L19 7"/></svg>
            {toast}
          </div>
        )}
      </main>

      {/* Detail Modal */}
      <ReportModal 
        report={selectedReport} 
        onClose={() => setSelectedReport(null)} 
        onStatusChange={handleStatusChange} 
      />

      <style>
        {`
          @media (max-width: 1000px) {
             main { margin-left: 0 !important; }
             aside { width: 0 !important; }
          }
           select {
            width: 100%;
            padding: 10px;
            background-color: var(--bg-secondary);
            border: 1px solid var(--border);
            border-radius: 8px;
            color: white;
            font-size: 14px;
            outline: none;
          }
          select:focus {
            border-color: var(--blue-main);
          }
        `}
      </style>
    </div>
  );
};

export default MunicipalDashboard;
