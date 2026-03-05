export default function Oferta() {
  return (
    <>
      <section className="section">
        <div className="card">
          <div className="badge">Oferta educativa</div>
          <h2 style={{ marginTop: '10px' }}>Niveles, horarios, metodología y servicios</h2>
          <p className="lead" style={{ marginTop: '10px' }}>
            Información académica y organizativa de la institución, orientada a estudiantes y familias.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="grid-2">
          <div className="card">
            <h3>Niveles educativos</h3>
            <p className="lead" style={{ marginTop: '10px' }}>Inicial II, Preparatoria, Básica Elemental y Básica Media</p>
            <hr className="sep" />
            <h4>Metodología</h4>
            <p className="lead" style={{ marginTop: '10px' }}>Modelo Constructivista</p>

            <div className="pills">
              <span>Aprendizaje activo</span><span>Participación</span><span>Construcción de conocimientos</span>
            </div>
          </div>

          <div className="card">
            <h3>Horarios y jornada</h3>
            <div className="info">
              <div className="row">
                <div className="k">Horario de clases</div>
                <div className="v">07:15 - 12:30</div>
              </div>
              <div className="row">
                <div className="k">Jornada</div>
                <div className="v">Estudiantes: 07:15 - 12:30 / Docentes: 07:00 - 15:30</div>
              </div>
              <div className="row">
                <div className="k">Total de estudiantes</div>
                <div className="v">174</div>
              </div>
              <div className="row">
                <div className="k">Total de docentes</div>
                <div className="v">14</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="grid-2">
          <div className="card">
            <h3>Oferta curricular adicional</h3>
            <p className="lead" style={{ marginTop: '10px', whiteSpace: 'pre-line' }}>
              Subnivel Inicial II, Preparatoria, Elemental y Media (desde Inicial II hasta Séptimo año).
              El equipo de trabajo está integrado por un directivo, ocho docentes tutores y docentes de áreas complementarias: Educación Cultural y Artística, Computación, Inglés, Educación Física, Educación Vial, equipo DECE (psicóloga y trabajo social) y personal de apoyo.
            </p>
          </div>

          <div className="card media">
            <img src="/assets/img/aulas.png" alt="Actividad académica en aula" />
            <div className="caption">Actividad académica </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="card">
          <h3>Equipo directivo y docente</h3>
          <div className="grid-2" style={{ marginTop: '12px' }}>
            <div className="card soft">
              <h4>Dirección</h4>
              <ul className="list">
                <li><strong>Directora:</strong> Mgs. Mercy Dolores Samaniego Songor</li>
                <li><strong>Email:</strong> msamaniego@loja.gob.ec</li>
                <li><strong>Contacto:</strong> 993441219</li>
              </ul>
            </div>
            <div className="card soft">
              <h4>Docencia y apoyo</h4>
              <ul className="list">
                <li>Docentes tutores y de áreas complementarias</li>
                <li>Equipo DECE (psicología y trabajo social)</li>
                <li>Personal de apoyo institucional</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
