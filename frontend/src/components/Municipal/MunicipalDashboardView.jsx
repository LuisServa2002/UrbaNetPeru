import React from 'react';
import { StatCard, MockMap } from '../Common';
import MonthSelector from './MonthSelector';
import FiltersPanel from './FiltersPanel';

const MunicipalDashboardView = ({ 
  currentMonth, 
  onMonthChange, 
  stats, 
  filteredReports, 
  onSelectReport, 
  filters, 
  onFilterChange, 
  onResetFilters 
}) => {
  return (
    <div className="animate-fade">
      {/* Month Selector */}
      <MonthSelector currentMonth={currentMonth} onMonthChange={onMonthChange} />

      {/* Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px', marginBottom: '32px' }}>
        <StatCard title="Total Reportes" value={stats.total} />
        <StatCard title="Reportes Críticos" value={stats.criticos} color="var(--red)" />
        <StatCard title="En Revisión" value={stats.revision} color="var(--yellow)" />
        <StatCard title="Resueltos" value={stats.resueltos} color="var(--green)" />
      </div>

      {/* Map and Filters */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '24px' }}>
        <div style={{ gridColumn: 'span 8', backgroundColor: 'var(--bg-card)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)', padding: '24px', height: '500px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h3 style={{ fontSize: '14px', fontWeight: '800', color: 'white', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Geolocalización de Incidencias</h3>
                <div style={{ display: 'flex', gap: '8px' }}>
                <button style={{ padding: '6px 12px', background: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: '8px', fontSize: '11px', color: 'var(--text-secondary)', cursor: 'pointer' }}>Satélite</button>
                <button style={{ padding: '6px 12px', background: 'var(--blue-main)', border: 'none', borderRadius: '8px', fontSize: '11px', color: 'white', fontWeight: '600', cursor: 'pointer' }}>Calle</button>
                </div>
            </div>
            <MockMap 
                height="360px" 
                pins={filteredReports} 
                onPinClick={onSelectReport}
            />
        </div>

        <div style={{ gridColumn: 'span 4' }}>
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

export default MunicipalDashboardView;
