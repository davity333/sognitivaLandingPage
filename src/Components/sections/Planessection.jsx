import './PlanesSection.css'

const hijoGratis = [
  'Registro diario básico',
  'Alertas básicas',
  'Calendario inteligente básico',
  'Notas del tutor entregadas cuando el estudiante está disponible',
  'Historial de 7 días',
  'Recepción de mensajes motivadores del padre/tutor',
]

const hijoPremium = [
  { title: 'Calendario inteligente avanzado', desc: 'IA que distribuye tareas y optimiza la semana' },
  { title: 'Predicción de 7 días', desc: 'Estimación anticipada de saturación futura' },
  { title: 'Recomendaciones personalizadas con IA', desc: 'Consejos basados en patrones del estudiante' },
  { title: 'Alertas inteligentes', desc: 'Notificaciones cuando existe riesgo real' },
  { title: 'Mensajes motivadores generados por IA', desc: 'La IA adapta el mensaje según el estado del estudiante' },
]

const padreGratis = [
  'Panel del hijo',
  'Historial de 3 meses',
  'Notas programadas',
  'Sugerencia automática de horarios',
  'Comparación de semanas y meses',
  'Enviar mensajes motivadores al hijo',
]

const padrePremium = [
  { title: 'Predicción avanzada del hijo', desc: 'Riesgo de saturación en los próximos días' },
  { title: 'Alertas premium', desc: 'Basadas en patrones reales de comportamiento' },
  { title: 'Informe semanal', desc: 'Resumen visual con análisis y recomendaciones' },
  { title: 'Recomendaciones para padres', desc: 'Consejos generados por IA para apoyar mejor' },
  { title: 'Correlaciones clave', desc: 'Relación entre sueño, tareas, emociones y saturación' },
  { title: 'Mensajes motivadores con IA', desc: 'La IA genera mensajes adecuados según el estado del hijo' },
]




function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" width="13" height="13">
      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" fill="currentColor"/>
    </svg>
  )
}

function StarIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" width="13" height="13">
      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" fill="currentColor"/>
    </svg>
  )
}

export default function PlanesSection() {
  return (
    <section className="planes-section" id="planes">
      <div className="section-container">
        <div className="section-header">
          <span className="section-tag tag-gold">Monetización</span>
          <h2 className="section-title">Planes para<br /><span className="title-accent-gold">cada usuario</span></h2>
          <p className="section-desc">Acceso gratuito para empezar, con funcionalidades premium para llevar el bienestar cognitivo al siguiente nivel.</p>
        </div>

        {/* ESTUDIANTE */}
        <div className="planes-block">
          <div className="block-label">
            <div className="block-dot blue-dot"></div>
            Estudiante / Hijo
          </div>
          <div className="planes-pair">

            {/* GRATIS HIJO */}
            <div className="plan-card">
              <div className="plan-header">
                <div className="plan-eyebrow">Estudiante</div>
                <h3 className="plan-name">Plan Gratis</h3>
                <div className="plan-price-row">
                  <span className="plan-price-amount">$0</span>
                  <span className="plan-price-period">para siempre</span>
                </div>
              </div>
              <div className="plan-sep"></div>
              <ul className="plan-feat-list">
                {hijoGratis.map((f, i) => (
                  <li key={i}>
                    <span className="feat-icon-wrap blue-check"><CheckIcon /></span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <button className="plan-btn plan-btn-free">Comenzar gratis</button>
            </div>

            {/* PREMIUM HIJO */}
            <div className="plan-card plan-card-premium">
              <div className="premium-badge">Premium</div>
              <div className="plan-header">
                <div className="plan-eyebrow">Estudiante</div>
                <h3 className="plan-name">Plan Premium</h3>
                <div className="plan-price-row">
                  <span className="plan-price-amount gradient-price">$4.99</span>
                  <span className="plan-price-period">por mes</span>
                </div>
              </div>
              <div className="plan-sep"></div>
              <ul className="plan-feat-list">
                {hijoPremium.map((f, i) => (
                  <li key={i} className="feat-with-desc">
                    <span className="feat-icon-wrap star-check"><StarIcon /></span>
                    <div>
                      <span className="feat-title">{f.title}</span>
                      {f.desc && <span className="feat-desc">{f.desc}</span>}
                    </div>
                  </li>
                ))}
              </ul>
              <button className="plan-btn plan-btn-premium">Obtener Premium</button>
            </div>

          </div>
        </div>

        {/* PADRE */}
        <div className="planes-block">
          <div className="block-label">
            <div className="block-dot indigo-dot"></div>
            Padre / Madre
          </div>
          <div className="planes-pair">

            {/* GRATIS PADRE */}
            <div className="plan-card">
              <div className="plan-header">
                <div className="plan-eyebrow">Padre / Madre</div>
                <h3 className="plan-name">Plan Gratis</h3>
                <div className="plan-price-row">
                  <span className="plan-price-amount">$0</span>
                  <span className="plan-price-period">para siempre</span>
                </div>
              </div>
              <div className="plan-sep"></div>
              <ul className="plan-feat-list">
                {padreGratis.map((f, i) => (
                  <li key={i}>
                    <span className="feat-icon-wrap indigo-check"><CheckIcon /></span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <button className="plan-btn plan-btn-free">Comenzar gratis</button>
            </div>

            {/* PREMIUM PADRE */}
            <div className="plan-card plan-card-premium plan-card-indigo">
              <div className="premium-badge premium-badge-indigo">Premium</div>
              <div className="plan-header">
                <div className="plan-eyebrow">Padre / Madre</div>
                <h3 className="plan-name">Plan Premium</h3>
                <div className="plan-price-row">
                  <span className="plan-price-amount gradient-price-indigo">$3.99</span>
                  <span className="plan-price-period">por mes</span>
                </div>
              </div>
              <div className="plan-sep"></div>
              <ul className="plan-feat-list">
                {padrePremium.map((f, i) => (
                  <li key={i} className="feat-with-desc">
                    <span className="feat-icon-wrap star-check-indigo"><StarIcon /></span>
                    <div>
                      <span className="feat-title">{f.title}</span>
                      {f.desc && <span className="feat-desc">{f.desc}</span>}
                    </div>
                  </li>
                ))}
              </ul>
              <button className="plan-btn plan-btn-premium plan-btn-indigo">Obtener Premium</button>
            </div>

          </div>
        </div>
      </div>

      <footer className="landing-footer">
        <div className="footer-inner">
          <div className="footer-logo">
            <div className="logo-icon small">
              <svg viewBox="0 0 24 24" fill="none"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" fill="currentColor"/></svg>
            </div>
            <span className="logo-text">SOSGNITIVA</span>
          </div>
          <p className="footer-tagline">IA para la detección y predicción de sobrecarga cognitiva</p>
          <p className="footer-copy">© 2025 SOSGNITIVA. Todos los derechos reservados.</p>
        </div>
      </footer>
    </section>
  )
}