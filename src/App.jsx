import { NavLink, Route, Routes } from "react-router-dom";
import Inicio from "./pages/Inicio";
import Bebidas from "./pages/Bebidas";
import DetalleCafe from "./pages/DetalleCafe";
import NoEncontrada from "./pages/NoEncontrada";
import "./App.css";

function App() {
  return (
    <>
      <header className="encabezado">
        <h1>☕ Lista de Cafés</h1>
        <p>Busca y filtra tus cafeterías favoritas.</p>

        {/* NavLink agrega la clase "active" al enlace de la página actual */}
        <nav className="menu">
          <NavLink to="/" end>
            Inicio
          </NavLink>
          <NavLink to="/bebidas">Bebidas (API)</NavLink>
        </nav>
      </header>

      <main className="contenedor">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/bebidas" element={<Bebidas />} />
          <Route path="/cafe/:nombre" element={<DetalleCafe />} />
          <Route path="*" element={<NoEncontrada />} />
        </Routes>
      </main>

      <footer className="pie">
        <p>Profe, ya me canse de codificar y arreglar esto.</p>
      </footer>
    </>
  );
}

export default App;
