import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { cafes } from "../data";

function DetalleCafe() {
  const { nombre } = useParams();
  const cafe = cafes.find((c) => c.nombre === nombre);

  useEffect(() => {
    console.log(`📄 Detalle solicitado: "${nombre}"`);
    if (!cafe) {
      console.warn(`⚠️ No existe un café llamado "${nombre}"`);
    }
  }, [nombre, cafe]);

  if (!cafe) {
    return (
      <section className="detalle">
        <h2>Café no encontrado</h2>
        <p>No existe un café llamado "{nombre}".</p>
        <Link className="volver" to="/">
          ← Volver al inicio
        </Link>
      </section>
    );
  }

  return (
    <section className="detalle">
      <Link className="volver" to="/">
        ← Volver al inicio
      </Link>

      <article className="tarjeta">
        <h2>{cafe.nombre}</h2>
        <p className="ciudad">📍 {cafe.ciudad}</p>
        <p className="descripcion">{cafe.descripcion}</p>
        <div className="meta">
          <span className="etiqueta">{cafe.tipo}</span>
          <span className="etiqueta">{cafe.precio}</span>
          <span className="estrellas">★ {cafe.calificacion.toFixed(1)}</span>
        </div>
      </article>
    </section>
  );
}

export default DetalleCafe;
