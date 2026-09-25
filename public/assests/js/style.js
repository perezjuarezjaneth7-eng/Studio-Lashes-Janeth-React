/* ============================================================
   style.js — Logica de la interfaz de usuario (UI)
   Solo maneja presentacion: menu, scroll, galeria y navbar
   Todo lo relacionado con citas esta en citas.js
   ============================================================ */

/* ── MENU HAMBURGUESA (en celular) ────────────────────────── */

/* Funcion que activa el menu hamburguesa al presionar el boton
   toggleId: el boton con las 3 lineas
   navId:    el menu de navegacion que se muestra/oculta */
const showMenu = (toggleId, navId) => {
  const toggle = document.getElementById(toggleId);
  const nav    = document.getElementById(navId);
  if (toggle && nav) {
    /* Agrega o quita la clase "show-menu" para mostrar u ocultar el nav */
    toggle.addEventListener("click", () => nav.classList.toggle("show-menu"));
  }
};

/* Inicializa el menu hamburguesa con los IDs correspondientes del HTML */
showMenu("nav-toggle", "nav");

/* Cierra el menu hamburguesa cuando el usuario hace click en cualquier enlace del nav */
document.querySelectorAll(".nav__link").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("nav").classList.remove("show-menu");
  });
});

/* ── RESALTADO DEL LINK ACTIVO ────────────────────────────── */

/* Marca con la clase "active-link" el enlace del nav que el usuario acaba de pulsar */
document.querySelectorAll(".nav__link").forEach(link => {
  link.addEventListener("click", function () {
    /* Primero quita el activo de todos los links */
    document.querySelectorAll(".nav__link").forEach(l => l.classList.remove("active-link"));
    /* Luego agrega el activo solo al link clickeado */
    this.classList.add("active-link");
  });
});

/* ── GALERIA — VER MAS / VER MENOS ───────────────────────── */

/* Muestra u oculta las fotos extra de la galeria
   Las fotos extra tienen la clase "gallery__extra" */
function toggleGaleria() {
  const extras  = document.querySelectorAll(".gallery__extra");
  const btn     = document.getElementById("btnVerMas");

  /* Si la primera foto extra ya esta visible, entonces hay que ocultarlas */
  const visible = extras[0].style.display !== "none";

  extras.forEach(img => {
    img.style.display = visible ? "none" : "block";
  });

  /* Cambia el texto del boton segun el estado actual */
  btn.textContent = visible ? "Ver más" : "Ver menos";
}

/* Exporta toggleGaleria al objeto window para que el HTML pueda llamarla */
window.toggleGaleria = toggleGaleria;

/* ── SOMBRA EN NAVBAR AL HACER SCROLL ────────────────────── */

/* Agrega una sombra al header cuando el usuario baja mas de 80px
   para darle efecto de "flotante" a la barra de navegacion */
window.addEventListener("scroll", () => {
  const header = document.getElementById("header");
  if (window.scrollY >= 80) header.classList.add("scroll-header");
  else                       header.classList.remove("scroll-header");
});
