/* ============================================================
   citasDAO.js — Acceso a datos de citas e historial en Firebase
   DAO = Data Access Object (objeto de acceso a datos)
   ============================================================ */

/* Guarda una nueva cita en Firebase con todos los campos requeridos
   Tambien registra el evento en la coleccion historial */
async function guardarCita(idCliente, nombre_completo, telefono, servicio, efecto, fecha, hora) {
  const ref = await db.collection("citas").add({
    id_cliente:     idCliente,
    nombre:         nombre_completo,
    telefono:       telefono,
    servicio:       servicio,
    efecto:         efecto || "",          /* Si no tiene efecto (ej. cejas), guarda cadena vacia */
    fecha:          fecha,
    hora:           hora,
    estado:         "pendiente",           /* Estado inicial de toda cita recien creada */
    fecha_registro: new Date().toISOString()
  });
  /* Registra en el historial que se creo una cita nueva */
  await registrarHistorial(ref.id, "cita_creada");
  return ref.id;
}

/* Busca una cita pendiente por nombre y telefono del cliente
   Se usa en el flujo de reagendar para encontrar la cita a modificar */
async function buscarCitaPorNombreYTelefono(nombre, telefono) {
  /* Filtra por telefono y estado pendiente en Firebase */
  const snap = await db.collection("citas")
    .where("telefono", "==", telefono)
    .where("estado",   "==", "pendiente")
    .get();

  if (snap.empty) return null;

  /* Busca dentro de los resultados por nombre, ignorando mayusculas/minusculas */
  const nombreBuscado = nombre.trim().toLowerCase();
  let citaEncontrada  = null;

  snap.forEach(doc => {
    const data = doc.data();
    if (data.nombre && data.nombre.trim().toLowerCase() === nombreBuscado) {
      citaEncontrada = { id: doc.id, ...data };
    }
  });

  return citaEncontrada;
}

/* Modifica la fecha y hora de una cita existente
   Cambia el estado a "modificada" para saber que fue reagendada */
async function modificarCita(idCita, nuevaFecha, nuevaHora) {
  await db.collection("citas").doc(idCita).update({
    fecha:  nuevaFecha,
    hora:   nuevaHora,
    estado: "modificada"
  });
  /* Registra en el historial que la cita fue modificada */
  await registrarHistorial(idCita, "cita_modificada");
}

/* Registra un evento en la coleccion historial
   Guarda que accion se hizo y cuando se hizo */
async function registrarHistorial(idCita, accion) {
  await db.collection("historial").add({
    id_cita:            idCita,
    accion:             accion,
    fecha_modificacion: new Date().toISOString()
  });
}
