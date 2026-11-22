import { Link, useLocation } from "react-router-dom";

function NoEncontrada() {
  const { pathname } = useLocation();
  console.warn(`🚫 Ruta inexistente: ${pathname}`);

  return (
    <section className="detalle">
      <h2>Error 404 · Página no encontrada</h2>
      <p>La dirección "{pathname}" no existe.</p>
      <Link className="volver" to="/">
        ← Volver al inicio
      </Link>
    </section>
  );
}

export default NoEncontrada;
