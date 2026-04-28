import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createReport } from '../utils/api';
import { getCurrentUser } from '../utils/storage';

const ReportPothole = () => {
  const navigate = useNavigate();
  const user = getCurrentUser();
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('Av. Próceres, San Juan de Miraflores, Lima');
  const [category, setCategory] = useState('bache');
  const [priority, setPriority] = useState('media');
  const [coords, setCoords] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleMapClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCoords({ x, y, lat: -12.1447, lng: -76.9962 });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!title.trim()) newErrors.title = 'El título es obligatorio';
    if (!description.trim()) newErrors.description = 'La descripción es obligatoria';
    if (!location.trim()) newErrors.location = 'La ubicación es obligatoria';
    if (!image) newErrors.image = 'La foto es obligatoria';
    if (!coords) newErrors.coords = 'Debes seleccionar la ubicación en el mapa';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      const reportData = {
        title,
        description,
        location,
        category,
        priority,
        latitude: coords?.lat || 0,
        longitude: coords?.lng || 0,
        images: [preview],
        userName: user?.name || 'Anónimo',
        userEmail: user?.email || ''
      };

      const response = await createReport(reportData);
      navigate('/confirmacion', { state: { report: response.report } });
    } catch (error) {
      setErrors({ submit: error.message || 'Error al crear el reporte' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-primary)', display: 'flex', flexDirection: 'column' }}>
      <header style={{ height: '64px', backgroundColor: 'var(--bg-primary)', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', padding: '0 32px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%', display: 'flex', alignItems: 'center', gap: '20px' }}>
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
              border: '1px solid var(--border)'
            }}
          >
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 12H3m0 0l6-6m-6 6l6 6"/></svg>
            Volver
          </button>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '800', color: 'white', letterSpacing: '-0.02em' }}>Reportar Incidencia</h2>
        </div>
      </header>

      <main style={{ maxWidth: '1200px', margin: '40px auto', padding: '0 32px', width: '100%' }}>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '40px' }}>

          {/* Column 1: Image and Description */}
          <section className="animate-fade">
            <div style={{ backgroundColor: 'var(--bg-card)', padding: '32px', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-md)' }}>
              <h3 style={{ fontSize: '14px', fontWeight: '800', color: 'white', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '24px' }}>Detalle del Reporte</h3>

              <div style={{ marginBottom: '24px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px', fontWeight: '700', color: 'var(--text-secondary)' }}>TÍTULO</label>
                <input
                  type="text"
                  placeholder="Ej: Bache grande en av. principal"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  maxLength="100"
                  style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: '10px', fontSize: '14px', padding: '12px', width: '100%', color: 'white' }}
                />
                {errors.title && <p style={{ color: 'var(--red)', fontSize: '11px', marginTop: '6px' }}>{errors.title}</p>}
              </div>

              <div style={{ marginBottom: '24px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px', fontWeight: '700', color: 'var(--text-secondary)' }}>CATEGORÍA</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: '10px', fontSize: '14px', padding: '12px', width: '100%', color: 'white' }}
                >
                  <option value="bache">Bache</option>
                  <option value="luminaria">Luminaria</option>
                  <option value="basura">Basura</option>
                  <option value="otro">Otro</option>
                </select>
              </div>

              <div style={{ marginBottom: '24px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px', fontWeight: '700', color: 'var(--text-secondary)' }}>PRIORIDAD</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: '10px', fontSize: '14px', padding: '12px', width: '100%', color: 'white' }}
                >
                  <option value="baja">Baja</option>
                  <option value="media">Media</option>
                  <option value="alta">Alta</option>
                </select>
              </div>

              <div style={{ marginBottom: '24px' }}>
                <label style={{ display: 'block', marginBottom: '12px', fontSize: '12px', fontWeight: '700', color: 'var(--text-secondary)' }}>EVIDENCIA FOTOGRÁFICA</label>
                <div
                  onClick={() => document.getElementById('fileInput').click()}
                  style={{
                    height: '300px',
                    border: `2px dashed ${errors.image ? 'var(--red)' : 'var(--border)'}`,
                    borderRadius: 'var(--radius-lg)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    overflow: 'hidden',
                    backgroundColor: 'rgba(15, 23, 42, 0.4)',
                    backgroundImage: preview ? `url(${preview})` : 'none',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    transition: 'var(--transition)'
                  }}
                  onMouseEnter={(e) => { if (!preview) e.currentTarget.style.borderColor = 'var(--blue-main)'; }}
                  onMouseLeave={(e) => { if (!preview) e.currentTarget.style.borderColor = errors.image ? 'var(--red)' : 'var(--border)'; }}
                >
                  {!preview && (
                    <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                      <div style={{ width: '64px', height: '64px', borderRadius: '50%', backgroundColor: 'rgba(37, 99, 235, 0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', color: 'var(--blue-accent)' }}>
                        <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/><circle cx="12" cy="13" r="3"/></svg>
                      </div>
                      <p style={{ fontWeight: '700', fontSize: '13px' }}>Subir o tomar foto</p>
                      <p style={{ fontSize: '11px', marginTop: '4px' }}>PNG, JPG hasta 10MB</p>
                    </div>
                  )}
                </div>
                <input
                  id="fileInput"
                  type="file"
                  hidden
                  accept="image/*"
                  onChange={handleImageChange}
                />
                {errors.image && <p style={{ color: 'var(--red)', fontSize: '11px', marginTop: '10px', fontWeight: '600' }}>{errors.image}</p>}
              </div>

              <div style={{ marginBottom: '8px' }}>
                <label style={{ display: 'block', marginBottom: '12px', fontSize: '12px', fontWeight: '700', color: 'var(--text-secondary)' }}>DESCRIPCIÓN DE LA INCIDENCIA</label>
                <textarea
                  rows="5"
                  placeholder="Proporcione detalles específicos que ayuden a la cuadrilla municipal..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  maxLength="500"
                  style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: '12px', fontSize: '14px', padding: '16px', width: '100%', color: 'white' }}
                />
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '8px' }}>
                  <span style={{ fontSize: '11px', fontWeight: '700', color: description.length > 450 ? 'var(--red)' : 'var(--text-muted)' }}>
                    {description.length} / 500
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Column 2: Location and Map */}
          <section className="animate-fade" style={{ animationDelay: '0.1s' }}>
            <div style={{ backgroundColor: 'var(--bg-card)', padding: '32px', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-md)' }}>
              <h3 style={{ fontSize: '14px', fontWeight: '800', color: 'white', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '24px' }}>Ubicación</h3>

              <div style={{ marginBottom: '24px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px', fontWeight: '700', color: 'var(--text-secondary)' }}>UBICACIÓN</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: '10px', fontSize: '14px', padding: '12px', width: '100%', color: 'white' }}
                />
                {errors.location && <p style={{ color: 'var(--red)', fontSize: '11px', marginTop: '6px' }}>{errors.location}</p>}
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px', fontWeight: '700', color: 'var(--text-secondary)' }}>SELECCIONA EN EL MAPA</label>
                <div
                  onClick={handleMapClick}
                  style={{
                    height: '380px',
                    backgroundColor: '#090e1a',
                    borderRadius: 'var(--radius-lg)',
                    border: `1px solid ${errors.coords ? 'var(--red)' : 'var(--border)'}`,
                    position: 'relative',
                    overflow: 'hidden',
                    cursor: 'crosshair',
                    backgroundImage: 'radial-gradient(rgba(38, 52, 73, 0.4) 1px, transparent 1px)',
                    backgroundSize: '24px 24px',
                    boxShadow: 'inset 0 0 40px rgba(0,0,0,0.5)'
                  }}
                >
                  <svg width="100%" height="100%" opacity="0.1" style={{ position: 'absolute', top: 0, left: 0 }}>
                    <path d="M50 100 L250 50 L400 80 L600 20 L850 120 L950 350 L700 500 L400 450 L50 400 Z" fill="var(--blue-main)" />
                    <line x1="0" y1="20%" x2="100%" y2="80%" stroke="var(--border)" strokeWidth="1" />
                    <line x1="30%" y1="0" x2="35%" y2="100%" stroke="var(--border)" strokeWidth="1" />
                  </svg>

                  {coords && (
                    <div style={{
                      position: 'absolute',
                      left: `${coords.x}%`,
                      top: `${coords.y}%`,
                      transform: 'translate(-50%, -100%)',
                      filter: 'drop-shadow(0 0 8px rgba(239, 68, 68, 0.6))'
                    }}>
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="var(--red)" stroke="white" strokeWidth="1.5"><path d="M12 21s-8-4.5-8-11.8A8 8 0 0112 2a8 8 0 018 7.2c0 7.3-8 11.8-8 11.8z"/><circle cx="12" cy="10" r="3" fill="white"/></svg>
                    </div>
                  )}

                  <div style={{ position: 'absolute', bottom: '16px', left: '16px', backgroundColor: 'rgba(15, 23, 42, 0.8)', color: 'white', padding: '8px 12px', borderRadius: '8px', fontSize: '10px', fontWeight: '800', border: '1px solid var(--border)', backdropFilter: 'blur(4px)' }}>
                    PUNTERO DE PRECISIÓN MUNICIPAL
                  </div>
                </div>
                {errors.coords && <p style={{ color: 'var(--red)', fontSize: '11px', marginTop: '10px', fontWeight: '600' }}>{errors.coords}</p>}
              </div>

              {coords && (
                <div style={{ padding: '16px', backgroundColor: 'rgba(30, 41, 59, 0.5)', borderRadius: '12px', border: '1px solid var(--border)', marginBottom: '32px', display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '8px', backgroundColor: 'var(--bg-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
                    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                  </div>
                  <div>
                    <strong style={{ display: 'block', fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>DIRECCIÓN DETECTADA</strong>
                    <p style={{ fontSize: '13px', fontWeight: '600', color: 'white' }}>Av. Próceres 450, San Juan de Miraflores, Lima</p>
                  </div>
                </div>
              )}

              {errors.submit && (
                <p style={{ color: 'var(--red)', fontSize: '12px', marginBottom: '16px', backgroundColor: 'rgba(239, 68, 68, 0.1)', padding: '12px', borderRadius: '8px' }}>
                  {errors.submit}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                style={{
                  width: '100%',
                  padding: '18px',
                  backgroundColor: loading ? 'rgba(37, 99, 235, 0.5)' : 'var(--blue-main)',
                  color: 'white',
                  borderRadius: '12px',
                  fontWeight: '800',
                  fontSize: '16px',
                  boxShadow: '0 8px 24px rgba(37, 99, 235, 0.25)',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  transition: 'var(--transition)'
                }}
                onMouseEnter={(e) => { if (!loading) { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 28px rgba(37, 99, 235, 0.35)'; }}}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(37, 99, 235, 0.25)'; }}
              >
                {loading ? 'Enviando...' : 'Enviar Reporte'}
              </button>
            </div>
          </section>

        </form>
      </main>
    </div>
  );
};

export default ReportPothole;