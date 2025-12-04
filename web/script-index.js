const mensaje = document.getElementById("banner");
const selector = document.getElementById("idioma");
const btn = document.getElementById("hamburger");
const menu = document.getElementById("menu");

function actualizarMensaje(idioma) {
  const mensajes = {
    es: "Bienvenidos Futboleros a este rincón",
    en: "Welcome Futbolers to this corner",
  };
  
  mensaje.textContent = mensajes[idioma] || "Welcome!";
}

// Mensaje inicial según navegador
actualizarMensaje(navigator.language.slice(0, 2));

// Actualizar cuando el usuario cambia la opción
selector.addEventListener("change", () => {
  localStorage.setItem("idiomaseleccionado", selector.value);
  actualizarMensaje(selector.value);
});

btn.addEventListener("click", () => {
  menu.classList.toggle("active");
});