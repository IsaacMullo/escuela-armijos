export default function Institucion() {
  return (
    <>
      <section className="section">
        <div className="card">
          <div className="badge">Institución</div>
          <h2 style={{ marginTop: '10px' }}>Historia, misión, visión y valores</h2>
          <p className="lead" style={{ marginTop: '10px' }}>
            Esta sección resume la identidad institucional y el enfoque formativo de la Unidad Educativa Municipal.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="grid-2">
          <div className="card">
            <h3>Historia institucional</h3>
            <p className="lead" style={{ marginTop: '10px', whiteSpace: 'pre-line' }}>
              La Escuela de Educación Básica Municipal “Monseñor Jorge Guillermo Armijos” fue creada como Escuela Particular, el 11 de julio de 1993.
              A partir del año 1995 se traslada a funcionar en el sector de Consacola, en la Av. Pablo Palacios entre las calles Madrid y Lugo.
              En mayo de 2002, a petición de la comunidad, pasa a ser regentada por el Municipio de Loja. Desde entonces y hasta la actualidad viene trabajando a favor de los niños y niñas de este sector de la ciudad.
            </p>
          </div>
          <div className="card media">
            <img src="/assets/img/escudo.png" alt="Imagen institucional" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="grid-3">
          <div className="card">
            <h3>Misión</h3>
            <p className="lead" style={{ marginTop: '10px', whiteSpace: 'pre-line' }}>
              La Unidad Educativa “Mons. Jorge Guillermo Armijos” trabaja con un sólido modelo pedagógico que permite formar talento humano orientado, guiado e instruido en forma integral. La planta docente se capacita frecuentemente e innova recursos adecuados a la realidad de los educandos, considerando la individualidad de cada estudiante e impulsando el desarrollo y bienestar de niñas y niños de la institución.
            </p>
          </div>
          <div className="card">
            <h3>Visión</h3>
            <p className="lead" style={{ marginTop: '10px', whiteSpace: 'pre-line' }}>
              La Unidad Educativa “Mons. Jorge Guillermo Armijos” fortalece su accionar basado en principios constitucionales, Currículo Nacional, Ley de Educación, Reglamento Interno y Código de Convivencia; respondiendo a las necesidades y exigencias de la educación actual. Forma estudiantes reflexivos, críticos y analíticos, respetuosos del entorno, con sentido de inclusión y capaces de desarrollarse plenamente para aportar al bienestar de la comunidad.
            </p>
          </div>
          <div className="card">
            <h3>Valores institucionales</h3>
            <p className="lead" style={{ marginTop: '10px' }}>Valores que guían la convivencia y el trabajo académico:</p>
            <div className="pills">
              <span>Respeto</span><span>Igualdad</span><span>Inclusión</span>
            </div>
            <hr className="sep" />
            <h4>Datos generales</h4>
            <ul className="list">
              <li><strong>Año de creación:</strong> 1993</li>
              <li><strong>Lema:</strong> Ciencia y Valores</li>
              <li><strong>Dirección:</strong> Consacola, Av. Pablo Palacios y Lugo (Loja, Ecuador)</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
