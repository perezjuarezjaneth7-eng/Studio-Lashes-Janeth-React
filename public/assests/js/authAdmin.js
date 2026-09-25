/* ============================================================
   authAdmin.js — Autenticacion del administrador
   Maneja el inicio y cierre de sesion usando Firebase Auth
   Coleccion Firebase: admins
   ============================================================ */

/* Inicia sesion con el correo y contrasena que escribe el admin */
async function iniciarSesion(correo, contrasena) {
  try {
    /* Llama a Firebase Auth para verificar credenciales */
    await firebase.auth().signInWithEmailAndPassword(correo, contrasena);
    return { ok: true };
  } catch (err) {
    /* Si hay error, lo traduce a un mensaje en espanol */
    return { ok: false, mensaje: traducirError(err.code) };
  }
}

/* Cierra la sesion activa y regresa al login del admin */
async function cerrarSesion() {
  await firebase.auth().signOut();
  window.location.href = "admin.html";
}

/* Verifica si hay una sesion activa al cargar la pagina
   Si hay sesion: muestra el panel. Si no: muestra el login */
function verificarSesion() {
  firebase.auth().onAuthStateChanged(user => {
    if (user) {
      mostrarPanel();
      cargarCitas();
    } else {
      document.getElementById("loginPanel").style.display = "flex";
      document.getElementById("adminPanel").style.display = "none";
    }
  });
}

/* Traduce los codigos de error de Firebase a mensajes en espanol
   para que el administrador entienda que salio mal */
function traducirError(code) {
  const errores = {
    "auth/user-not-found":        "❌ No existe una cuenta con ese correo",
    "auth/wrong-password":        "❌ Contraseña incorrecta",
    "auth/invalid-email":         "❌ El formato del correo no es válido",
    "auth/too-many-requests":     "⚠️ Demasiados intentos fallidos. Espera un momento",
    "auth/invalid-credential":    "❌ Correo o contraseña incorrectos",
    "auth/network-request-failed":"❌ Sin conexión a internet. Revisa tu red",
    "auth/user-disabled":         "❌ Esta cuenta ha sido deshabilitada"
  };
  /* Si el codigo no esta en el diccionario, muestra un mensaje generico */
  return errores[code] || "❌ Error al iniciar sesión. Verifica tus datos";
}
