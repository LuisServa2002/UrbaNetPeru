import React from 'react';
import { StatCard } from '../Common';
import MonthSelector from './MonthSelector';
import FiltersPanel from './FiltersPanel';
import ReportsTable from './ReportsTable';

const MunicipalReports = ({ 
  currentMonth, 
  onMonthChange, 
  stats, 
  reports, 
  onSelectReport, 
  filters, 
  onFilterChange, 
  onResetFilters 
}) => {
  const handleExport = (type) => {
    alert(`Exportación ${type} generada correctamente.`);
  };

  return (
    <div className="animate-fade">
      <div style={{ marginBottom: '32px' }}>
        <h2 style={{ fontSize: '1.75rem', fontWeight: '800', color: 'white', letterSpacing: '-0.02em', marginBottom: '8px' }}>Gestión de reportes</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Consulta, filtra y gestiona las incidencias registradas.</p>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', alignItems: 'flex-start', marginBottom: '32px' }}>
        <MonthSelector currentMonth={currentMonth} onMonthChange={onMonthChange} />
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 180px)', gap: '16px' }}>
            <StatCard title="Total del Mes" value={stats.total} height="100px" />
            <StatCard title="Críticos" value={stats.criticos} color="var(--red)" height="100px" />
            <StatCard title="En Revisión" value={stats.revision} color="var(--yellow)" height="100px" />
            <StatCard title="Resueltos" value={stats.resueltos} color="var(--green)" height="100px" />
        </div>
      </div>

      <div style={{ backgroundColor: 'var(--bg-card)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)', padding: '24px', marginBottom: '32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h3 style={{ fontSize: '14px', fontWeight: '800', color: 'white', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Reportes Recientes</h3>
            <div style={{ display: 'flex', gap: '8px' }}>
                <button 
                  onClick={() => handleExport('CSV')}
                  style={{ padding: '8px 16px', borderRadius: '10px', background: 'var(--bg-secondary)', border: '1px solid var(--border)', fontSize: '11px', fontWeight: '700', color: 'var(--text-secondary)', cursor: 'pointer' }}
                >
                    Exportar CSV
                </button>
                <button 
                  onClick={() => handleExport('PDF')}
                  style={{ padding: '8px 16px', borderRadius: '10px', background: 'var(--blue-main)', border: 'none', fontSize: '11px', fontWeight: '700', color: 'white', cursor: 'pointer' }}
                >
                    Generar Reporte PDF
                </button>
            </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '32px' }}>
            <div>
                <FiltersPanel 
                    filters={filters} 
                    onFilterChange={onFilterChange} 
                    onReset={onResetFilters}
                    showDate={true}
                />
            </div>
            
            <div style={{ backgroundColor: 'rgba(15, 23, 42, 0.2)', borderRadius: '16px', border: '1px solid var(--border)', overflow: 'hidden' }}>
                <ReportsTable reports={reports} onSelectReport={onSelectReport} />
            </div>
        </div>
      </div>
    </div>
  );
};

export default MunicipalReports;
