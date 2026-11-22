import { useEffect, useState } from "react";
import { bebidasRespaldo } from "../bebidasRespaldo";

const URL_BEBIDAS = "https://api.sampleapis.com/coffee";

function Bebidas() {
  const [tipoBebida, setTipoBebida] = useState("hot");
  const [bebidas, setBebidas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [intento, setIntento] = useState(0); // sube de 1 en 1 para reintentar

  useEffect(() => {
    const controlador = new AbortController();

    async function cargar() {
      setCargando(true);
      setError(null);
      console.log(`🌐 Pidiendo bebidas (${tipoBebida}) a la API...`);

      try {
        const respuesta = await fetch(`${URL_BEBIDAS}/${tipoBebida}`, {
          signal: controlador.signal,
        });
        if (!respuesta.ok) {
          throw new Error(`Error HTTP ${respuesta.status}`);
        }

        const datos = await respuesta.json();
        console.log(`✅ Llegaron ${datos.length} bebidas (${tipoBebida})`);
        console.table(
          datos.slice(0, 5).map(({ id, title }) => ({ id, title }))
        );
        setBebidas(datos);
      } catch (err) {
        if (err.name === "AbortError") {
          console.log("⏹️ Petición cancelada (cambió la pestaña)");
          return;
        }
        console.error("❌ No se pudo cargar la API:", err);
        console.warn("📦 Usando bebidas de respaldo guardadas en el proyecto");
        setBebidas(bebidasRespaldo[tipoBebida]);
        setError(
          `La API no respondió (${err.message}). Mostrando bebidas guardadas.`
        );
      } finally {
        if (!controlador.signal.aborted) {
          setCargando(false);
        }
      }
    }

    cargar();

    return () => controlador.abort();
  }, [tipoBebida, intento]);

  return (
    <section className="bebidas" aria-label="Bebidas de café">
      <h2>Bebidas de café (desde una API)</h2>

      <div className="pestanas">
        <button
          type="button"
          className={tipoBebida === "hot" ? "activa" : ""}
          onClick={() => setTipoBebida("hot")}
        >
          ☕ Calientes
        </button>
        <button
          type="button"
          className={tipoBebida === "iced" ? "activa" : ""}
          onClick={() => setTipoBebida("iced")}
        >
          🧊 Frías
        </button>
      </div>

      {cargando && <p className="estado">Cargando bebidas...</p>}
      {error && (
        <p className="estado error">
          {error}{" "}
          <button
            type="button"
            className="reintentar"
            onClick={() => setIntento((n) => n + 1)}
          >
            Reintentar
          </button>
        </p>
      )}

      {!cargando && (
        <div className="lista">
          {bebidas.map((bebida) => (
            <article className="tarjeta" key={`${tipoBebida}-${bebida.id}`}>
              {bebida.image && (
                <img
                  className="bebida-img"
                  src={bebida.image}
                  alt={bebida.title}
                  loading="lazy"
                  onError={(e) => {
                    console.warn(`🖼️ Imagen no disponible: ${bebida.title}`);
                    e.currentTarget.style.display = "none";
                  }}
                />
              )}
              <h3>{bebida.title}</h3>
              <p className="descripcion">{bebida.description}</p>
              {Array.isArray(bebida.ingredients) && (
                <p className="ingredientes">
                  <strong>Ingredientes:</strong> {bebida.ingredients.join(", ")}
                </p>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default Bebidas;
