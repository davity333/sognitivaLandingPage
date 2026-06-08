import './UsuariosSection.css'

const hijоFeatures = [
  { icon: <svg viewBox="0 0 24 24" fill="none"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z" fill="currentColor"/></svg>, label: 'Registro diario de hábitos' },
  { icon: <svg viewBox="0 0 24 24" fill="none"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z" fill="currentColor"/></svg>, label: 'Análisis emocional NLP' },
  { icon: <svg viewBox="0 0 24 24" fill="none"><path d="M13 2.05v2.02c3.95.49 7 3.85 7 7.93 0 3.21-1.81 6-4.72 7.28L13 17v5h5l-1.22-1.22C19.91 19.07 22 15.76 22 12c0-5.18-3.95-9.45-9-9.95zM11 2.05C5.95 2.55 2 6.82 2 12c0 3.76 2.09 7.07 5.22 8.78L6 22h5v-5l-2.28 2.28C7.81 18 6 15.21 6 12c0-4.08 3.05-7.44 7-7.93V2.05z" fill="currentColor"/></svg>, label: 'Predicción de sobrecarga' },
  { icon: <svg viewBox="0 0 24 24" fill="none"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" fill="currentColor"/></svg>, label: 'Asistente IA personalizado' },
  { icon: <svg viewBox="0 0 24 24" fill="none"><path d="M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z" fill="currentColor"/></svg>, label: 'Calendario inteligente IA' },
  { icon: <svg viewBox="0 0 24 24" fill="none"><path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" fill="currentColor"/></svg>, label: 'Alertas y modo protección' },
  { icon: <svg viewBox="0 0 24 24" fill="none"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z" fill="currentColor"/></svg>, label: 'Recepción de notas parentales' },
  { icon: <svg viewBox="0 0 24 24" fill="none"><path d="M9 11H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2zm2-7h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11z" fill="currentColor"/></svg>, label: 'Historial y minería personal' },
]

const padreFeatures = [
  { icon: <svg viewBox="0 0 24 24" fill="none"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z" fill="currentColor"/></svg>, label: 'Panel de tendencias del hijo' },
  { icon: <svg viewBox="0 0 24 24" fill="none"><path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" fill="currentColor"/></svg>, label: 'Alertas de riesgo cognitivo' },
  { icon: <svg viewBox="0 0 24 24" fill="none"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" fill="currentColor"/></svg>, label: 'Consejos generados por IA' },
  { icon: <svg viewBox="0 0 24 24" fill="none"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z" fill="currentColor"/></svg>, label: 'Envío de notas respetuosas' },
  { icon: <svg viewBox="0 0 24 24" fill="none"><path d="M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z" fill="currentColor"/></svg>, label: 'Propuesta de horario alternativo' },
  { icon: <svg viewBox="0 0 24 24" fill="none"><path d="M9 11H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2zm2-7h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11z" fill="currentColor"/></svg>, label: 'Comparaciones semanales' },
]

export default function UsuariosSection() {
  return (
    <section className="usuarios-section" id="usuarios">
      <div className="section-container">
        <div className="section-header">
          <span className="section-tag tag-indigo">Usuarios</span>
          <h2 className="section-title">Diseñado para<br /><span className="title-accent-indigo">dos perfiles distintos</span></h2>
          <p className="section-desc">SOSGNITIVA entiende que estudiantes y padres necesitan experiencias diferentes, pero complementarias, dentro de un mismo ecosistema.</p>
        </div>

        <div className="usuarios-grid">
          {/* HIJO */}
          <div className="usuario-card hijo-card">
            <div className="usuario-header">
              <div className="avatar-wrap avatar-blue">
                <svg viewBox="0 0 24 24" fill="none"><path d="M12 2a5 5 0 1 0 0 10A5 5 0 0 0 12 2zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm0 11c-5.33 0-8 2.67-8 4v1h16v-1c0-1.33-2.67-4-8-4z" fill="currentColor"/></svg>
              </div>
              <div>
                <h3 className="usuario-role">Hijo / Estudiante</h3>
                <p className="usuario-sub">Control total de su bienestar cognitivo</p>
              </div>
            </div>
            <div className="usuario-badge-row">
              <span className="u-badge">Autonomía</span>
              <span className="u-badge">Privacidad</span>
              <span className="u-badge">IA Personalizada</span>
            </div>
            <div className="feature-list">
              {hijоFeatures.map((f, i) => (
                <div className="feature-item" key={i}>
                  <div className="feat-icon blue-icon">{f.icon}</div>
                  <span>{f.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CONNECTOR */}
          <div className="connector-col">
            <div className="connector-line"></div>
            <div className="connector-circle">
              <svg viewBox="0 0 24 24" fill="none"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" fill="currentColor"/></svg>
            </div>
            <div className="connector-line"></div>
            <p className="connector-label">Comunicación<br />respetuosa</p>
          </div>

          {/* PADRE */}
          <div className="usuario-card padre-card">
            <div className="usuario-header">
              <div className="avatar-wrap avatar-indigo">
                <svg viewBox="0 0 24 24" fill="none"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" fill="currentColor"/></svg>
              </div>
              <div>
                <h3 className="usuario-role">Padre / Madre</h3>
                <p className="usuario-sub">Acompañamiento sin invadir la privacidad</p>
              </div>
            </div>
            <div className="usuario-badge-row">
              <span className="u-badge u-badge-indigo">No invasivo</span>
              <span className="u-badge u-badge-indigo">Alertas</span>
              <span className="u-badge u-badge-indigo">Panel seguro</span>
            </div>
            <div className="feature-list">
              {padreFeatures.map((f, i) => (
                <div className="feature-item" key={i}>
                  <div className="feat-icon indigo-icon">{f.icon}</div>
                  <span>{f.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}