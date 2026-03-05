import { Link } from 'react-router-dom';

export default function Inscripciones() {
  return (
    <>
      <section className="section">
        <div className="card">
          <div className="badge">Proceso de inscripción</div>
          <h2 style={{ marginTop: '10px' }}>Requisitos y pasos</h2>
          <p className="lead" style={{ marginTop: '10px' }}>
            A continuación se detallan los documentos y condiciones recomendadas para la matrícula.
            (Puedes adaptar fechas o costos según lo que indique la institución).
          </p>
        </div>
      </section>

      <section className="section">
        <div className="grid-2">
          <div className="card">
            <h3>Requisitos para la inscripción</h3>
            <ul className="checklist">
              <li>Plataforma RUNACHAY: llenar en línea e imprimir en una sola hoja la ficha de matrícula con todos los datos solicitados y foto.</li>
              <li>Descargar, llenar y presentar impreso: “Acta de Compromiso” y “Permiso de Salida de la Institución”.</li>
              <li>Copia a color de la cédula de ciudadanía del estudiante.</li>
              <li>Copia a color de la cédula de ciudadanía de los padres de familia y del representante legal.</li>
              <li>Copia de la planilla de luz donde conste el CÓDIGO ÚNICO ELÉCTRICO.</li>
              <li>Tres fotos tamaño carnet con el uniforme de la institución, actualizadas.</li>
              <li>Copia del comprobante de pago de matrícula y pensión de los meses de septiembre y octubre.</li>
              <li>Certificado visual actualizado.</li>
              <li>Certificado médico (en caso de afección médica especial o alergias).</li>
              <li>Certificado de revisión auditiva.</li>
              <li>Para Inicial II y Preparatoria: copia del carnet de vacunas.</li>
              <li>A partir de Segundo GEB: carpeta con documentos de años anteriores (certificados originales de matrícula y promoción) y certificado del DECE.</li>
              <li>Asistir a la entrevista y evaluación psicopedagógica con el representante del DECE y docente de grado.</li>
            </ul>
            <div className="btns">
              <Link className="btn ghost" to="/galeria-contacto#contacto">Contactar</Link>
              <Link className="btn ghost" to="/oferta">Ver oferta educativa</Link>
            </div>
          </div>

          <div className="card">
            <h3>Recomendaciones</h3>
            <ul className="list">
              <li>Reunir documentos con anticipación (copias legibles y actualizadas).</li>
              <li>Verificar que las fotos tamaño carnet sean recientes y con uniforme.</li>
              <li>Confirmar el procedimiento de RUNACHAY y las fechas de matrícula.</li>
              <li>En caso de estudiantes nuevos, asistir puntualmente a la entrevista y evaluación psicopedagógica.</li>
            </ul>
            <hr className="sep" />
            <h4>Enlace de fotos (actos cívicos)</h4>
            <p className="lead" style={{ marginTop: '10px' }}>
              La institución comparte material fotográfico en redes sociales:
            </p>
            <div className="btns">
              <a 
                className="btn primary" 
                target="_blank" 
                rel="noopener noreferrer" 
                href="https://www.facebook.com/photo.php?fbid=2066680907418557&set=a.113999662686701&type=3&mibextid=wwXIfr&rdid=dRvQ4G5ZsrCJY0XK&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1HPChRcrGJ%2F%3Fmibextid%3DwwXIfr#"
              >
                Ver publicación en Facebook
              </a>
            </div>
            <p className="small" style={{ marginTop: '10px' }}>*El enlace abre en una pestaña nueva.</p>
          </div>
        </div>
      </section>
    </>
  );
}
