import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="header">
      <div className="container header-inner">
        <Link className="brand" to="/" style={{ textDecoration: 'none', color: 'inherit' }} onClick={closeMenu}>
          <img className="logo" src="/assets/img/escudo.png" alt="Escudo de la Unidad Educativa" />
          <div className="brand-meta">
            <h1>Unidad Educativa Municipal<br /><span>Mons. Jorge Guillermo Armijos</span></h1>
            <div className="tag">Lema: <strong>Ciencia y Valores</strong> • Desde <strong>1993</strong></div>
          </div>
        </Link>

        <button 
          className="menu-btn" 
          id="menuBtn" 
          aria-label="Abrir menú"
          onClick={toggleMenu}
        >
          ☰
        </button>

        <nav className={`nav ${isMenuOpen ? 'open' : ''}`} id="nav">
          <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""} onClick={closeMenu}>
            Inicio
          </NavLink>
          <NavLink to="/institucion" className={({ isActive }) => isActive ? "active" : ""} onClick={closeMenu}>
            Institución
          </NavLink>
          <NavLink to="/oferta" className={({ isActive }) => isActive ? "active" : ""} onClick={closeMenu}>
            Oferta
          </NavLink>
          <NavLink to="/inscripciones" className={({ isActive }) => isActive ? "active" : ""} onClick={closeMenu}>
            Inscripción
          </NavLink>
          <NavLink to="/galeria-contacto" className={({ isActive }) => isActive ? "active" : ""} onClick={closeMenu}>
            Galería y contacto
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
