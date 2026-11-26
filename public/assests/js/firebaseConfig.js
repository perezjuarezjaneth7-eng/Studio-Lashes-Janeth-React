/* ============================================================
   firebaseConfig.js — Configuracion de Firebase
   Conecta la app con la base de datos en la nube (Firestore)
   y el sistema de autenticacion (Auth)
   ============================================================ */

/* Objeto con las credenciales del proyecto de Firebase */
const firebaseConfig = {
  apiKey:            "AIzaSyDawsMXg79bOaG9j5zmtj1OxImkbrpan8I",
  authDomain:        "studio-lashes-janeth-gestion.firebaseapp.com",
  projectId:         "studio-lashes-janeth-gestion",
  storageBucket:     "studio-lashes-janeth-gestion.firebasestorage.app",
  messagingSenderId: "57152055933",
  appId:             "1:57152055933:web:be4a774f8b342f56085f14"
};

/* Inicializa la app de Firebase con la configuracion de arriba */
firebase.initializeApp(firebaseConfig);

/* Crea la referencia a la base de datos Firestore para usarla en todo el proyecto */
const db = firebase.firestore();

/* Cuando el DOM este listo, carga los servicios si la funcion existe
   (solo se llama en index.html, no en admin.html) */
document.addEventListener("DOMContentLoaded", async () => {
  if (typeof cargarServicios === "function") {
    await cargarServicios();
  }
  console.log("✅ App lista");
});
