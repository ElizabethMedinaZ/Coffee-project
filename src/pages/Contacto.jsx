
function Contacto() {
  return (
    <section className="contacto">
      <h2>📩 Contáctanos</h2>

      <p>
        ¿Conoces una cafetería que debería aparecer
        en nuestra lista? ¡Nos encantaría conocerla!
      </p>

      <form className="formulario">
        <label>Nombre:</label>
        <input
          type="text"
          placeholder="Escribe tu nombre"
        />

        <label>Correo electrónico:</label>
        <input
          type="email"
          placeholder="Escribe tu correo"
        />

        <label>Mensaje:</label>
        <textarea
          placeholder="Escribe tu mensaje"
          rows="5"
        />

        <button type="button">
          Enviar mensaje
        </button>
      </form>
    </section>
  );
}

export default Contacto;
