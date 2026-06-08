import './ProblemaSection.css'

const problemas = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none"><path d="M6 2v6l2 2-2 2v6l6-3 6 3v-6l-2-2 2-2V2l-6 3-6-3z" fill="currentColor"/></svg>
    ),
    titulo: 'Falta de sueño y exceso de tareas',
    desc: 'Los estudiantes acumulan horas de deuda de sueño mientras enfrentan cargas académicas que exceden su capacidad de procesamiento cognitivo.'
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none"><path d="M12 1a9 9 0 1 0 0 18A9 9 0 0 0 12 1zm0 16a7 7 0 1 1 0-14 7 7 0 0 1 0 14zm.5-11H11v6l5.25 3.15.75-1.23-4.5-2.67V6z" fill="currentColor"/></svg>
    ),
    titulo: 'Interrupciones en momentos críticos',
    desc: 'Las interrupciones durante períodos de alta concentración rompen el flujo cognitivo, reduciendo la efectividad del estudio hasta en un 40%.'
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" fill="currentColor"/></svg>
    ),
    titulo: 'Padres sin información oportuna',
    desc: 'Los padres carecen de herramientas para detectar cuándo sus hijos están saturados, generando conflictos familiares por falta de comunicación asertiva.'
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none"><path d="M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z" fill="currentColor"/></svg>
    ),
    titulo: 'Sin organización temporal inteligente',
    desc: 'No existen calendarios adaptativos que distribuyan las actividades académicas considerando el estado cognitivo real del estudiante en cada momento.'
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none"><path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" fill="currentColor"/></svg>
    ),
    titulo: 'Uso prolongado de redes sociales',
    desc: 'El consumo descontrolado de contenido digital fragmenta la atención y eleva los niveles de cortisol, acelerando la saturación cognitiva.'
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none"><path d="M11.5 2C6.81 2 3 5.81 3 10.5S6.81 19 11.5 19h.5v3c4.86-2.34 8-7 8-11.5C20 5.81 16.19 2 11.5 2zm1 14.5h-2v-2h2v2zm0-4h-2c0-3.25 3-3 3-5 0-1.1-.9-2-2-2s-2 .9-2 2h-2c0-2.21 1.79-4 4-4s4 1.79 4 4c0 2.5-3 2.75-3 5z" fill="currentColor"/></svg>
    ),
    titulo: 'Ausencia de herramientas personalizadas',
    desc: 'Las soluciones actuales son genéricas y no miden la sobrecarga cognitiva de forma individual, contextual ni predictiva.'
  }
]

export default function ProblemaSection() {
  return (
    <section className="problema-section" id="problema">
      <div className="section-container">
        <div className="section-header">
          <span className="section-tag">Planteamiento del Problema</span>
          <h2 className="section-title">Una crisis silenciosa<br /><span className="title-accent">que nadie está midiendo</span></h2>
          <p className="section-desc">La sobrecarga cognitiva afecta a millones de estudiantes cada día, pero permanece invisible por falta de herramientas adecuadas de detección y prevención.</p>
        </div>

        <div className="problema-grid">
          {problemas.map((p, i) => (
            <div className="problema-card" key={i}>
              <div className="card-icon-wrap">
                {p.icon}
              </div>
              <h3 className="card-title">{p.titulo}</h3>
              <p className="card-desc">{p.desc}</p>
              <div className="card-glow"></div>
            </div>
          ))}
        </div>

        <div className="problema-cta-card">
          <div className="cta-inner">
            <div className="cta-icon">
              <svg viewBox="0 0 24 24" fill="none"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" fill="currentColor"/></svg>
            </div>
            <div className="cta-text">
              <h3>Actualmente no existe ninguna plataforma</h3>
              <p>que integre detección cognitiva personalizada, monitoreo familiar respetuoso y calendario inteligente en un solo lugar.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}