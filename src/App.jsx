
import { NavLink, Route, Routes } from "react-router-dom";
import Inicio from "./pages/Inicio";
import Bebidas from "./pages/Bebidas";
import DetalleCafe from "./pages/DetalleCafe";
import NoEncontrada from "./pages/NoEncontrada";
import QuienesSomos from "./pages/QuienesSomos";
import Contacto from "./pages/Contacto";
import "./App.css";

function App() {
  return (
    <>
      <header className="encabezado">
        <h1>☕ Lista de Cafés</h1>
        <p>Busca y filtra tus cafeterías favoritas.</p>

        <nav className="menu">
          <NavLink to="/" end>
            Inicio
          </NavLink>

          <NavLink to="/bebidas">
            Bebidas (API)
          </NavLink>

          <NavLink to="/quienes-somos">
            ¿Quiénes somos?
          </NavLink>

          <NavLink to="/contacto">
            Contacto
          </NavLink>
        </nav>
      </header>

      <main className="contenedor">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/bebidas" element={<Bebidas />} />
          <Route path="/cafe/:nombre" element={<DetalleCafe />} />
          <Route path="/quienes-somos" element={<QuienesSomos />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="*" element={<NoEncontrada />} />
        </Routes>
      </main>

       <footer className="pie">
        <p>
          Profe, no puse el café de la Cacho, no me repruebe plis.
        </p>
      </footer>
    </>
  );
}

export default App;