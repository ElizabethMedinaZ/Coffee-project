import { useEffect, useMemo, useState } from "react";
import { cafes } from "./data";
import { bebidasRespaldo } from "./bebidasRespaldo";
import "./App.css";

function normalizar(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function valoresUnicos(campo) {
  return [...new Set(cafes.map((c) => c[campo]))].sort((a, b) =>
    a.localeCompare(b, "es")
  );
}

const ciudades = valoresUnicos("ciudad");
const tipos = valoresUnicos("tipo");

function TarjetaCafe({ cafe }) {
  return (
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
  );
}

const URL_BEBIDAS = "https://api.sampleapis.com/coffee";

function BebidasCafe() {
  const [tipoBebida, setTipoBebida] = useState("hot");
  const [bebidas, setBebidas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [intento, setIntento] = useState(0); // sube de 1 en 1 para reintentar

  // Se ejecuta al montar el componente y cada vez que cambia tipoBebida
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
      <h2>Bebidas de café </h2>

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

function App() {
  const [busqueda, setBusqueda] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [tipo, setTipo] = useState("");
  const [orden, setOrden] = useState("nombre");

  const resultados = useMemo(() => {
    const termino = normalizar(busqueda.trim());

    const filtrados = cafes.filter((cafe) => {
      const coincideTexto =
        termino === "" ||
        normalizar(cafe.nombre).includes(termino) ||
        normalizar(cafe.descripcion).includes(termino);
      const coincideCiudad = ciudad === "" || cafe.ciudad === ciudad;
      const coincideTipo = tipo === "" || cafe.tipo === tipo;
      return coincideTexto && coincideCiudad && coincideTipo;
    });

    if (orden === "calificacion") {
      filtrados.sort((a, b) => b.calificacion - a.calificacion);
    } else if (orden === "precio") {
      filtrados.sort((a, b) => a.precio.length - b.precio.length);
    } else {
      filtrados.sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
    }

    return filtrados;
  }, [busqueda, ciudad, tipo, orden]);

  useEffect(() => {
    console.log(`☕ App cargada con ${cafes.length} cafés`);
  }, []);

  useEffect(() => {
    console.log("🔎 Filtros actuales:", { busqueda, ciudad, tipo, orden });
    console.log(`Mostrando ${resultados.length} de ${cafes.length} cafés`);
    console.table(
      resultados.map(({ nombre, ciudad, tipo, calificacion }) => ({
        nombre,
        ciudad,
        tipo,
        calificacion,
      }))
    );
  }, [resultados, busqueda, ciudad, tipo, orden]);

  function limpiarFiltros() {
    setBusqueda("");
    setCiudad("");
    setTipo("");
    setOrden("nombre");
  }

  return (
    <>
      <header className="encabezado">
        <h1>☕ Lista de Cafés</h1>
        <p>Busca y filtra tus cafeterías favoritas.</p>
      </header>

      <main className="contenedor">
        <section className="controles" aria-label="Búsqueda y filtros">
          <input
            type="search"
            placeholder="Buscar por nombre o descripción..."
            aria-label="Buscar café"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />

          <select
            aria-label="Filtrar por ciudad"
            value={ciudad}
            onChange={(e) => setCiudad(e.target.value)}
          >
            <option value="">Todas las ciudades</option>
            {ciudades.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            aria-label="Filtrar por tipo"
            value={tipo}
            onChange={(e) => setTipo(e.target.value)}
          >
            <option value="">Todos los tipos</option>
            {tipos.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>

          <select
            aria-label="Ordenar resultados"
            value={orden}
            onChange={(e) => setOrden(e.target.value)}
          >
            <option value="nombre">Ordenar: Nombre (A-Z)</option>
            <option value="calificacion">Ordenar: Mejor calificados</option>
            <option value="precio">Ordenar: Precio (menor a mayor)</option>
          </select>

          <button type="button" onClick={limpiarFiltros}>
            Limpiar filtros
          </button>
        </section>

        <p className="contador" aria-live="polite">
          Mostrando {resultados.length} de {cafes.length} cafés
        </p>

        <section className="lista" aria-label="Resultados">
          {resultados.length === 0 ? (
            <p className="vacio">No se encontraron cafés con esos filtros.</p>
          ) : (
            resultados.map((cafe) => (
              <TarjetaCafe key={cafe.nombre} cafe={cafe} />
            ))
          )}
        </section>
        <BebidasCafe />
      </main>

      <footer className="pie">
        <p>Profe, tengo hambre</p>
      </footer>
    </>
  );
}

export default App;
