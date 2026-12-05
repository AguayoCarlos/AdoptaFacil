
// Función para activar el modo oscuro
const botonModo = document.getElementById("modoOscuro");

if (botonModo) {
    botonModo.addEventListener("click", function () {
        document.body.classList.toggle("modo-oscuro");

        const modoActivado = document.body.classList.contains("modo-oscuro");

        botonModo.textContent = modoActivado
            ? "Activar modo claro"
            : "Activar modo oscuro";

        botonModo.setAttribute("aria-pressed", modoActivado);
    });
}

// Función para el formulario de adopción
const formulario = document.getElementById("formularioAdopcion");

if (formulario) {
    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();

        const mensaje = document.getElementById("mensaje");

        mensaje.textContent =
            "¡Solicitud registrada correctamente! Gracias por querer adoptar. Recuerda que este es un prototipo y los datos no se envían a un servidor.";

        mensaje.className = "mt-3 text-success fw-bold";

        formulario.reset();
    });
}
