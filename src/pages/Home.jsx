import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-grid">
          <div className="card hero-panel">
            <div className="badge">Unidad Educativa Municipal • Loja</div>
            <h2 style={{ marginTop: '10px' }}>Unidad Educativa Municipal Mons. Jorge Guillermo Armijos</h2>
            <p className="lead" style={{ marginTop: '10px' }}>
              Formación con enfoque <strong>Modelo Constructivista</strong>, promoviendo respeto, igualdad, inclusión.
            </p>

            <div className="kpis">
              <div className="kpi">
                <div className="label">Estudiantes</div>
                <div className="value">174</div>
              </div>
              <div className="kpi">
                <div className="label">Docentes</div>
                <div className="value">14</div>
              </div>
              <div className="kpi">
                <div className="label">Horario</div>
                <div className="value">07:15 - 12:30</div>
              </div>
            </div>

            <div className="btns">
              <Link className="btn primary" to="/inscripciones">Requisitos de inscripción</Link>
              <Link className="btn ghost" to="/institucion">Conoce la institución</Link>
            </div>

            <hr className="sep" />

            <div className="info">
              <div className="row">
                <div className="k">Dirección</div>
                <div className="v">Consacola, Av. Pablo Palacios y Lugo (Loja, Ecuador)</div>
              </div>
              <div className="row">
                <div className="k">Contacto</div>
                <div className="v">3027485 • <a href="mailto:guillermoarmijos1964@gmail.com" style={{ color: 'var(--text)' }}>guillermoarmijos1964@gmail.com</a></div>
              </div>
              <div className="row">
                <div className="k">Red oficial</div>
                <div className="v">Facebook: “Monseñor Jorge Guillermo Armijos”</div>
              </div>
            </div>
          </div>

          <div className="card media">
            <img src="/assets/img/fachada.png" alt="Fachada de la institución" />
            <div className="caption">Fachada de la Institucion</div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="grid-3">
          <div className="card soft">
            <h3>Quiénes somos</h3>
            <p className="lead" style={{ marginTop: '10px' }}>
              Institución municipal creada en 1993, comprometida con el aprendizaje significativo y el acompañamiento integral
              de niñas y niños del sector de Consacola.
            </p>
          </div>

          <div className="card soft">
            <h3>Niveles educativos</h3>
            <p className="lead" style={{ marginTop: '10px' }}>
              Inicial II, Preparatoria, Básica Elemental y Básica Media.
            </p>
            <div className="pills">
              <span>Inicial II</span><span>Preparatoria</span><span>Elemental</span><span>Media</span>
            </div>
          </div>

          <div className="card soft">
            <h3>Valores institucionales</h3>
            <p className="lead" style={{ marginTop: '10px' }}>Nuestro trabajo se guía por principios de convivencia y comunidad.</p>
            <div className="pills">
              <span>Respeto</span><span>Igualdad</span><span>Inclusión</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="grid-2">
          <div className="card">
            <h3>Mensaje institucional</h3>
            <p className="lead" style={{ marginTop: '10px' }}>
              La educación es un esfuerzo conjunto entre familia, escuela y comunidad. En nuestra unidad educativa, promovemos hábitos,
              respeto por el entorno y participación activa en el proceso formativo.
            </p>
            <div className="btns">
              <Link className="btn ghost" to="/oferta">Ver oferta educativa</Link>
              <Link className="btn ghost" to="/galeria-contacto">Galería y contacto</Link>
            </div>
          </div>

          <div className="card">
            <h3>Datos rápidos</h3>
            <ul className="list">
              <li><strong>Jornada:</strong> Estudiantes: 07:15 - 12:30 / Docentes: 07:00 - 15:30</li>
              <li><strong>Metodología:</strong> Modelo Constructivista</li>
              <li><strong>Directora:</strong> Mgs. Mercy Dolores Samaniego Songor</li>
              <li><strong>Correo institucional:</strong> guillermoarmijos1964@gmail.com</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
