import React from 'react';

const MonthSelector = ({ currentMonth, onMonthChange }) => {
  const months = [
    { name: 'Enero', value: 0 },
    { name: 'Febrero', value: 1 },
    { name: 'Marzo', value: 2 },
    { name: 'Abril', value: 3 },
    { name: 'Mayo', value: 4 },
    { name: 'Junio', value: 5 },
    { name: 'Julio', value: 6 },
    { name: 'Agosto', value: 7 },
    { name: 'Septiembre', value: 8 },
    { name: 'Octubre', value: 9 },
    { name: 'Noviembre', value: 10 },
    { name: 'Diciembre', value: 11 },
  ];

  const years = [2025, 2026];

  const handlePrev = () => {
    let newMonth = currentMonth.month - 1;
    let newYear = currentMonth.year;
    if (newMonth < 0) {
      newMonth = 11;
      newYear -= 1;
    }
    onMonthChange({ month: newMonth, year: newYear });
  };

  const handleNext = () => {
    let newMonth = currentMonth.month + 1;
    let newYear = currentMonth.year;
    if (newMonth > 11) {
      newMonth = 0;
      newYear += 1;
    }
    onMonthChange({ month: newMonth, year: newYear });
  };

  const currentMonthName = months.find(m => m.value === currentMonth.month).name;

  return (
    <div style={{ 
      display: 'flex', 
      alignItems: 'center', 
      gap: '16px', 
      padding: '12px 24px', 
      backgroundColor: 'var(--bg-card)', 
      borderRadius: '12px', 
      border: '1px solid var(--border)',
      width: 'fit-content',
      marginBottom: '24px'
    }}>
      <span style={{ fontSize: '11px', fontWeight: '800', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Periodo de análisis:</span>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <button 
          onClick={handlePrev}
          style={{ 
            width: '32px', height: '32px', borderRadius: '8px', border: '1px solid var(--border)', 
            backgroundColor: 'var(--bg-secondary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' 
          }}
        >
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M11 5l-5 5 5 5"/></svg>
        </button>
        <div style={{ minWidth: '120px', textAlign: 'center', fontSize: '14px', fontWeight: '700', color: 'white' }}>
          {currentMonthName} {currentMonth.year}
        </div>
        <button 
          onClick={handleNext}
          style={{ 
            width: '32px', height: '32px', borderRadius: '8px', border: '1px solid var(--border)', 
            backgroundColor: 'var(--bg-secondary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' 
          }}
        >
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 5l5 5-5 5"/></svg>
        </button>
      </div>
    </div>
  );
};

export default MonthSelector;
