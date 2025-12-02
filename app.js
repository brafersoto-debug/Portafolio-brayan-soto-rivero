// Seleccionamos el botón del menú (icono hamburguesa)
const menuToggle = document.querySelector(".menu-toggle");

// Seleccionamos la lista del menú de navegación
const navMenu = document.querySelector("nav ul");

// FORMULARIO DE CONTACTO

const form = document.getElementById("form-contacto");
const respuesta = document.getElementById("respuesta");

form.addEventListener("submit", function (e) {
  e.preventDefault(); // Evita recargar la página

  const nombre = document.getElementById("nombre").value.trim();
  const correo = document.getElementById("correo").value.trim();
  const telefono = document.getElementById("telefono").value.trim();
  const mensaje = document.getElementById("mensaje").value.trim();

  // Validación básica
  if (!nombre || !correo || !telefono || !mensaje) {
    respuesta.textContent = "Por favor completa todos los campos.";
    respuesta.style.color = "red";
    return;
  }

  // Validación del correo
  const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regexCorreo.test(correo)) {
    respuesta.textContent = "Ingresa un correo válido.";
    respuesta.style.color = "red";
    return;
  }

  // Aquí podrías llamar a un backend real
  respuesta.textContent = "¡Mensaje enviado correctamente!";
  respuesta.style.color = "green";

  form.reset(); // Limpia el formulario
});

