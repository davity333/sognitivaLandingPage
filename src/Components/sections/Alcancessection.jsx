import './AlcancesSection.css'

const alcances = [
  {
    num: '01',
    title: 'Registro y análisis de hábitos',
    items: ['Registro diario de sueño, tareas y emociones', 'Historial personal con tendencias visuales', 'Modo rápido y modo automático de registro']
  },
  {
    num: '02',
    title: 'Predicción cognitiva con ML',
    items: ['Algoritmos de Machine Learning entrenados por perfil', 'Predicción de saturación en tiempo real', 'Alertas tempranas ante riesgo cognitivo']
  },
  {
    num: '03',
    title: 'Análisis emocional con NLP',
    items: ['Procesamiento de lenguaje natural en registros escritos', 'Detección de estados emocionales implícitos', 'Correlación entre emoción y saturación']
  },
  {
    num: '04',
    title: 'Asistente LLM personalizado',
    items: ['Recomendaciones generadas por IA contextual', 'Adaptadas al perfil y estado actual del estudiante', 'Consejos para padres basados en datos reales']
  },
  {
    num: '05',
    title: 'Panel de monitoreo familiar',
    items: ['Visualización de tendencias sin datos sensibles', 'Alertas de riesgo con factores influyentes', 'Comparaciones semanales y mensuales']
  },
  {
    num: '06',
    title: 'Calendario inteligente',
    items: ['Ingreso libre de actividades por día', 'Generación automática de horario equilibrado', 'Propuesta de horario alternativo por tutor (opcional)']
  },
  {
    num: '07',
    title: 'Comunicación respetuosa',
    items: ['Notas de padres entregadas en momentos adecuados', 'Protección contra interrupciones en días críticos', 'Sistema de autorización controlado por el hijo']
  },
  {
    num: '08',
    title: 'Minería de datos personal',
    items: ['Identificación de patrones y factores de riesgo', 'Análisis longitudinal del comportamiento cognitivo', 'Reportes automáticos semanales']
  }
]

export default function AlcancesSection() {
  return (
    <section className="alcances-section" id="alcances">
      <div className="section-container">
        <div className="section-header">
          <span className="section-tag tag-cyan">Alcances</span>
          <h2 className="section-title">Todo lo que<br /><span className="title-accent-cyan">SOSGNITIVA abarca</span></h2>
          <p className="section-desc">Un ecosistema completo de funcionalidades diseñadas para cubrir cada aspecto del bienestar cognitivo estudiantil.</p>
        </div>

        <div className="alcances-grid">
          {alcances.map((a, i) => (
            <div className="alcance-card" key={i}>
              <div className="alcance-num">{a.num}</div>
              <h3 className="alcance-title">{a.title}</h3>
              <ul className="alcance-list">
                {a.items.map((item, j) => (
                  <li key={j}>
                    <span className="list-dot"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}