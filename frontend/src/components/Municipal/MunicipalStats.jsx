import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, 
  PieChart, Pie, Cell, LineChart, Line 
} from 'recharts';
import MonthSelector from './MonthSelector';
import FiltersPanel from './FiltersPanel';

const MunicipalStats = ({ currentMonth, onMonthChange, reports, filters, onFilterChange, onResetFilters }) => {
  // Process data for charts
  const severityData = [
    { name: 'Leve', value: reports.filter(r => r.severity === 'Leve').length, color: '#10b981' },
    { name: 'Moderado', value: reports.filter(r => r.severity === 'Moderado').length, color: '#f59e0b' },
    { name: 'Crítico', value: reports.filter(r => r.severity === 'Crítico').length, color: '#ef4444' },
    { name: 'No deter.', value: reports.filter(r => r.severity === 'No determinada').length, color: '#9ca3af' },
  ];

  const statusData = [
    { name: 'Recibido', value: reports.filter(r => r.status === 'Recibido').length },
    { name: 'Revisión', value: reports.filter(r => r.status === 'En revisión').length },
    { name: 'Proceso', value: reports.filter(r => r.status === 'En proceso').length },
    { name: 'Resuelto', value: reports.filter(r => r.status === 'Resuelto').length },
    { name: 'Rechazado', value: reports.filter(r => r.status === 'Rechazado').length },
  ];

  const districtData = [
    { name: 'San Juan M', value: reports.filter(r => r.distrito === 'San Juan de Miraflores').length },
    { name: 'Miraflores', value: reports.filter(r => r.distrito === 'Miraflores').length },
    { name: 'San Isidro', value: reports.filter(r => r.distrito === 'San Isidro').length },
    { name: 'Cercado', value: reports.filter(r => r.distrito === 'Cercado de Lima').length },
    { name: 'San Borja', value: reports.filter(r => r.distrito === 'San Borja').length },
  ].sort((a, b) => b.value - a.value);

  const trendData = [
    { name: 'Ene', value: 12 },
    { name: 'Feb', value: 18 },
    { name: 'Mar', value: 25 },
    { name: 'Abr', value: reports.length }, // Mocking April with actual filtered result
  ];

  const COLORS = ['#10b981', '#f59e0b', '#ef4444', '#9ca3af'];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div style={{ backgroundColor: 'var(--bg-card)', padding: '12px', border: '1px solid var(--border)', borderRadius: '8px' }}>
          <p style={{ color: 'white', fontWeight: '700', fontSize: '13px', marginBottom: '4px' }}>{label}</p>
          <p style={{ color: 'var(--blue-accent)', fontWeight: '800', fontSize: '14px' }}>{payload[0].value} Reportes</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="animate-fade">
      <div style={{ marginBottom: '32px' }}>
        <h2 style={{ fontSize: '1.75rem', fontWeight: '800', color: 'white', letterSpacing: '-0.02em', marginBottom: '8px' }}>Estadísticas</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Análisis mensual de incidencias urbanas registradas.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '32px' }}>
        <aside style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <MonthSelector currentMonth={currentMonth} onMonthChange={onMonthChange} />
            <FiltersPanel 
                filters={filters} 
                onFilterChange={onFilterChange} 
                onReset={onResetFilters} 
                showDate={true}
            />
        </aside>

        <main>
          {reports.length === 0 ? (
            <div style={{ padding: '60px', textAlign: 'center', color: 'var(--text-muted)', backgroundColor: 'var(--bg-card)', borderRadius: '24px', border: '1px solid var(--border)' }}>
                <p style={{ fontSize: '1.25rem', fontWeight: '600' }}>No hay datos suficientes</p>
                <p style={{ fontSize: '0.9rem' }}>Ajusta los filtros para visualizar estadísticas.</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                <div style={{ backgroundColor: 'var(--bg-card)', padding: '24px', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)' }}>
                    <h3 style={{ fontSize: '12px', fontWeight: '800', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '24px' }}>Por Nivel de Gravedad</h3>
                    <div style={{ height: '250px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={severityData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {severityData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip content={<CustomTooltip />} />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div style={{ backgroundColor: 'var(--bg-card)', padding: '24px', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)' }}>
                    <h3 style={{ fontSize: '12px', fontWeight: '800', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '24px' }}>Por Estado de Gestión</h3>
                    <div style={{ height: '250px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={statusData} layout="vertical">
                                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
                                <XAxis type="number" stroke="var(--text-muted)" fontSize={10} />
                                <YAxis dataKey="name" type="category" stroke="var(--text-muted)" fontSize={10} width={80} />
                                <Tooltip cursor={{ fill: 'transparent' }} content={<CustomTooltip />} />
                                <Bar dataKey="value" fill="var(--blue-main)" radius={[0, 4, 4, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div style={{ backgroundColor: 'var(--bg-card)', padding: '24px', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)' }}>
                    <h3 style={{ fontSize: '12px', fontWeight: '800', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '24px' }}>Tendencia Histórica (6 meses)</h3>
                    <div style={{ height: '250px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={trendData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                                <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={12} />
                                <YAxis stroke="var(--text-muted)" fontSize={12} />
                                <Tooltip content={<CustomTooltip />} />
                                <Line type="monotone" dataKey="value" stroke="var(--blue-accent)" strokeWidth={3} dot={{ r: 4, fill: 'var(--blue-accent)' }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div style={{ backgroundColor: 'var(--bg-card)', padding: '24px', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)' }}>
                    <h3 style={{ fontSize: '12px', fontWeight: '800', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '24px' }}>Ranking por Distrito / Sector</h3>
                    <div style={{ height: '250px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={districtData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                                <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={10} />
                                <YAxis stroke="var(--text-muted)" fontSize={10} />
                                <Tooltip cursor={{ fill: 'transparent' }} content={<CustomTooltip />} />
                                <Bar dataKey="value" fill="var(--blue-main)" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default MunicipalStats;
