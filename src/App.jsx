import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Institucion from './pages/Institucion';
import Oferta from './pages/Oferta';
import Inscripciones from './pages/Inscripciones';
import GaleriaContacto from './pages/GaleriaContacto';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Header />
      <main className="page">
        <div className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/institucion" element={<Institucion />} />
            <Route path="/oferta" element={<Oferta />} />
            <Route path="/inscripciones" element={<Inscripciones />} />
            <Route path="/galeria-contacto" element={<GaleriaContacto />} />
          </Routes>
        </div>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
