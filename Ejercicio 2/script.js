const formulario = document.getElementById("formulario");
const nombre = document.getElementById("nombre");
const email = document.getElementById("email");
const mensaje = document.getElementById("mensaje");
formulario.addEventListener("submit", (event) => {
  event.preventDefault();
  nombre.classList.remove("error");
  email.classList.remove("error");
  mensaje.textContent = "";
  if (nombre.value.trim() === "" || email.value.trim() === "") {
    mensaje.textContent = "Todos los campos son obligatorios";
    nombre.classList.add("error");
    email.classList.add("error");
    return;
  }
  if (!email.value.includes("@")) {
    mensaje.textContent = "El correo debe contener @";
    email.classList.add("error");
    return;
  }
  mensaje.textContent = "Formulario válido";
});
