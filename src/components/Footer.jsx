export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <div>© <span id="year">{year}</span> Unidad Educativa Municipal Mons. Jorge Guillermo Armijos</div>
        </div>
        <div className="small">
          <a href="mailto:guillermoarmijos1964@gmail.com">guillermoarmijos1964@gmail.com</a> • 3027485
        </div>
      </div>
    </footer>
  );
}
