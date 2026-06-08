import './SolucionSection.css'

const tecnologias = [
  { label: 'Machine Learning', sub: 'Predicción de saturación', color: '#3b82f6' },
  { label: 'NLP', sub: 'Análisis emocional', color: '#6366f1' },
  { label: 'Minería de Datos', sub: 'Patrones y tendencias', color: '#06b6d4' },
  { label: 'LLM Asistente', sub: 'Recomendaciones IA', color: '#8b5cf6' },
]

const funcionalidades = [
  {
    icon: <svg viewBox="0 0 24 24" fill="none"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z" fill="currentColor"/></svg>,
    title: 'Medición cognitiva personalizada',
    desc: 'Registra hábitos diarios y analiza patrones individuales para determinar el nivel real de saturación del estudiante.'
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" fill="currentColor"/></svg>,
    title: 'Panel familiar no invasivo',
    desc: 'Los padres acceden a tendencias y alertas sin exponer información sensible del hijo, respetando su privacidad y autonomía.'
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none"><path d="M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z" fill="currentColor"/></svg>,
    title: 'Calendario inteligente con IA',
    desc: 'Genera automáticamente un horario equilibrado distribuyendo actividades sin generar saturación adicional.'
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z" fill="currentColor"/></svg>,
    title: 'Notas inteligentes programadas',
    desc: 'Las comunicaciones de padres se entregan únicamente cuando el nivel de sobrecarga del estudiante es bajo.'
  },
]

export default function SolucionSection() {
  return (
    <section className="solucion-section" id="solucion">
      <div className="section-container">
        <div className="section-header">
          <span className="section-tag tag-blue">Propuesta de Solución</span>
          <h2 className="section-title">SOSGNITIVA: donde la IA<br /><span className="title-accent-blue">cuida tu mente</span></h2>
          <p className="section-desc">Una aplicación móvil inteligente que combina tecnologías avanzadas para medir, predecir y gestionar la sobrecarga cognitiva de forma personalizada.</p>
        </div>

        {/* Tech pills */}
        <div className="tech-pills">
          {tecnologias.map((t, i) => (
            <div className="tech-pill" key={i} style={{ '--pill-color': t.color }}>
              <span className="pill-dot" style={{ background: t.color }}></span>
              <div>
                <div className="pill-label">{t.label}</div>
                <div className="pill-sub">{t.sub}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Main feature layout */}
        <div className="solucion-layout">
          <div className="solucion-visual">
            <div className="phone-mockup">
              <div className="phone-screen">
                <div className="screen-header">
                  <div className="screen-avatar"></div>
                  <div>
                    <div className="screen-name">Hola, Sofía</div>
                    <div className="screen-date">Nivel cognitivo de hoy</div>
                  </div>
                </div>
                <div className="screen-gauge">
                  <div className="gauge-label">Sobrecarga</div>
                  <div className="gauge-bar">
                    <div className="gauge-fill" style={{ width: '42%' }}></div>
                  </div>
                  <div className="gauge-val">42% — Moderado</div>
                </div>
                <div className="screen-chips">
                  <div className="chip chip-blue">Sueño: 7h</div>
                  <div className="chip chip-indigo">Estrés: Bajo</div>
                  <div className="chip chip-cyan">Tareas: 3</div>
                </div>
                <div className="screen-rec">
                  <div className="rec-icon">
                    <svg viewBox="0 0 24 24" fill="none"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z" fill="currentColor"/></svg>
                  </div>
                  <span>Recomendación de IA lista</span>
                </div>
                <div className="screen-cal-mini">
                  <div className="cal-title">Calendario Hoy</div>
                  <div className="cal-item"><span className="cal-dot blue"></span>Matemáticas — 10:00</div>
                  <div className="cal-item"><span className="cal-dot indigo"></span>Lectura — 14:00</div>
                  <div className="cal-item"><span className="cal-dot cyan"></span>Descanso — 16:00</div>
                </div>
              </div>
            </div>
          </div>

          <div className="solucion-cards">
            {funcionalidades.map((f, i) => (
              <div className="func-card" key={i}>
                <div className="func-icon">{f.icon}</div>
                <div>
                  <h3 className="func-title">{f.title}</h3>
                  <p className="func-desc">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}