import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function GaleriaContacto() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location]);

  const handleSubmit = (event) => {
    event.preventDefault();
    alert('Mensaje enviado (demo).');
  };

  return (
    <>
      <section className="section">
        <div className="card">
          <div className="badge">Galería y contacto</div>
          <h2 style={{ marginTop: '10px' }}>Material fotográfico y canales oficiales</h2>
          <p className="lead" style={{ marginTop: '10px' }}>

          </p>
        </div>
      </section>

      <section className="section">
        <div className="gallery">
          <article className="card tile big">
            <img src="/assets/img/fachada.png" alt="Fachada de la institución" />
            <div className="meta">
              <h3>Fachada de la institución</h3>
            </div>
          </article>

          <article className="card tile">
            <img src="/assets/img/docente.png" alt="Equipo docente" />
            <div className="meta">
              <h4>Equipo docente</h4>
              <p>El equipo docente de la institución</p>
            </div>
          </article>

          <article className="card tile">
            <img src="/assets/img/aulas.png" alt="Aulas y actividades" />
            <div className="meta">
              <h4>Aulas y actividades</h4>
              <p>Estudiantes en aulas realizando sus respectivas actividades</p>
            </div>
          </article>

          <article className="card tile">
            <img src="/assets/img/actos.png" alt="Actos cívicos" />
            <div className="meta">
              <h4>Actos cívicos</h4>
              <p>Procesos de actos civicos de los estudiantes de la institucion</p>
              <div className="btns">
                <a 
                  className="btn ghost" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  href="https://www.facebook.com/photo.php?fbid=2066680907418557&set=a.113999662686701&type=3&mibextid=wwXIfr&rdid=dRvQ4G5ZsrCJY0XK&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1HPChRcrGJ%2F%3Fmibextid%3DwwXIfr#"
                >
                  Ver en Facebook
                </a>
              </div>
            </div>
          </article>

          <article className="card tile">
            <img src="/assets/img/actividad.png" alt="Actividades en clase" />
            <div className="meta">
              <h4>Actividades con estudiantes</h4>
              <p>Estudiantes realizando las presentaciones con los estudiantes</p>
            </div>
          </article>
        </div>
      </section>

      <section className="section" id="contacto">
        <div className="grid-2">
          <div className="card">
            <h3>Contacto</h3>
            <div className="info">
              <div className="row">
                <div className="k">Dirección</div>
                <div className="v">Consacola, Av. Pablo Palacios y Lugo (Loja, Ecuador)</div>
              </div>
              <div className="row">
                <div className="k">Teléfono</div>
                <div className="v">3027485</div>
              </div>
              <div className="row">
                <div className="k">Email</div>
                <div className="v"><a href="mailto:guillermoarmijos1964@gmail.com" style={{ color: 'var(--text)' }}>guillermoarmijos1964@gmail.com</a></div>
              </div>
              <div className="row">
                <div className="k">Facebook</div>
                <div className="v">“Monseñor Jorge Guillermo Armijos”</div>
              </div>
            </div>
            <hr className="sep" />
            <p className="small">
            </p>
          </div>

          {/* <div className="card">
            <h3>Formulario</h3>
            <p className="lead" style={{ marginTop: '10px' }}>
              
            </p>
            <form className="form" onSubmit={handleSubmit}>
              <label>Nombre
                <input required type="text" placeholder="Tu nombre" />
              </label>
              <label>Correo
                <input required type="email" placeholder="correo@email.com" />
              </label>
              <label>Mensaje
                <textarea required rows="5" placeholder="Escribe tu mensaje..."></textarea>
              </label>
              <button className="btn primary" type="submit">Enviar</button>
            </form>
          </div> */}
        </div>
      </section>
    </>
  );
}
