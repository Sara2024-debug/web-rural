const btnBienvenida = document.getElementById("btnBienvenida");

const formulario = document.getElementById("formularioContacto");

const nombre = document.getElementById("nombre");

const correo = document.getElementById("correo");

const mensaje = document.getElementById("mensaje");

const respuestaFormulario = document.getElementById("respuestaFormulario");

btnBienvenida.addEventListener("click", function () {
  alert("¡Bienvenido! Gracias por visitar nuestro sitio web rural.");
});

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  if (
    nombre.value.trim() === "" ||
    correo.value.trim() === "" ||
    mensaje.value.trim() === ""
  ) {
    respuestaFormulario.textContent = "Por favor, completa todos los campos.";

    respuestaFormulario.style.color = "red";

    return;
  }

  if (!correo.value.includes("@") || !correo.value.includes(".")) {
    respuestaFormulario.textContent = "Por favor, escribe un correo válido.";

    respuestaFormulario.style.color = "red";

    return;
  }

  respuestaFormulario.textContent = "Formulario enviado correctamente.";

  respuestaFormulario.style.color = "green";

  formulario.reset();
});
