
function QuienesSomos() {
  const integrantes = [
    {
      nombre: "Medina Zavala Dannia Elizabeth",
      cargo: "Cargo: Desarrollador web",
      foto: `${import.meta.env.BASE_URL}integrantes/Integrante1.jpg.jpeg`,
      biografia:
        "Participó en el desarrollo de la aplicación, colaborando en la creación de sus funciones y diseño. Y también hizo todo, bye."
    },
    {
      nombre: "Delfin Gastelum Amed Fernando",
      cargo: "Cargo: Aportador de ideas",
      foto: `${import.meta.env.BASE_URL}integrantes/Integrante2.jpg.jpeg`,
      biografia:
        "Contribuyó con ideas para el proyecto, ayudando a crear lo que hoy es Coffee-Project."
    },
    {
      nombre: "Baron Aguirre Valeria Selene",
      cargo: "Cargo: Apoyo emocional",
      foto: `${import.meta.env.BASE_URL}integrantes/Integrante3.jpg.jpeg`,
      biografia:
        "Si no hubiera sido por ella, el desarrollador habría caído en la locura JAJAJA."
    },
    {
      nombre: "Palacios Sanchez Irving Sebastián",
      cargo: "Cargo: Apoyo emocional",
      foto: `${import.meta.env.BASE_URL}integrantes/Integrante4.jpg.jpeg`,
      biografia:
        "Pobrecito, aguantó las mentadas de madre del desarrollador JAJAJA."
    },
    {
      nombre: "Amaro Ortiz Shirley Dominick",
      cargo: "Cargo: Apoyo emocional",
      foto: `${import.meta.env.BASE_URL}integrantes/Integrante5.jpg.jpeg`,
      biografia:
        "Mantuvo alimentado y cuerdo al desarrollador, gracias por tanto, perdón por tan poco"
    }
  ];

  return (
    <section className="quienes-somos">
      <div className="presentacion-equipo">
        <h2>¿Quiénes somos?</h2>

        <p>
          Somos un equipo de estudiantes apasionados por
          la tecnología y el mundo del café. Creamos Lista
          de Cafés con la intención de ofrecer una plataforma
          donde las personas puedan descubrir cafeterías,
          conocer nuevas bebidas y explorar diferentes
          establecimientos de México.
        </p>
      </div>

      <h3 className="titulo-equipo">
        Conoce a nuestro equipo
      </h3>

      <div className="equipo-grid">
        {integrantes.map((integrante, index) => (
          <article className="integrante-card" key={index}>
            <img
              src={integrante.foto}
              alt={`Fotografía de ${integrante.nombre}`}
              className="foto-integrante"
            />

            <div className="info-integrante">
              <h4>{integrante.nombre}</h4>
              <span>{integrante.cargo}</span>
              <p>{integrante.biografia}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="informacion-proyecto">
        <h3>Objetivo principal</h3>

        <p>
          Nuestro objetivo es facilitar la búsqueda y
          descubrimiento de cafeterías en México mediante
          una aplicación web intuitiva. Reunimos información
          de establecimientos de Tijuana, Oaxaca y Querétaro,
          permitiendo consultar sus características,
          calificaciones y detalles.
        </p>

        <h3>¿Por qué elegimos esta API?</h3>

        <p>
          Elegimos utilizar una API de bebidas porque
          complementa la temática de nuestro proyecto y
          permite mostrar información adicional sobre
          diferentes bebidas. Además, nos dio la oportunidad
          de aprender a obtener y presentar datos externos
          dentro de nuestra aplicación utilizando React.
        </p>
      </div>
    </section>
  );
}

export default QuienesSomos;
