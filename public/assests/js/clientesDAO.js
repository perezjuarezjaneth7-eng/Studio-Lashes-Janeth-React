/* ============================================================
   clientesDAO.js — Acceso a datos de clientes en Firebase
   DAO = Data Access Object (objeto de acceso a datos)
   Equivale a ProductoDAO.java
   Coleccion Firebase: clientes
   ============================================================ */

/* Busca un cliente en Firebase usando su numero de telefono
   Retorna el objeto del cliente si existe, o null si no esta registrado */
async function buscarClientePorTelefono(telefono) {
  const snap = await db.collection("clientes")
    .where("telefono", "==", telefono)
    .limit(1)   /* Solo necesitamos 1 resultado, no toda la coleccion */
    .get();

  if (snap.empty) return null;
  /* Retorna el cliente con su ID de documento incluido */
  return { id: snap.docs[0].id, ...snap.docs[0].data() };
}

/* Crea un nuevo cliente en la coleccion "clientes" de Firebase
   Se llama solo cuando el telefono no esta registrado previamente */
async function crearCliente(nombre_completo, telefono, servicio) {
  const ref = await db.collection("clientes").add({
    nombre_completo,
    telefono,
    servicio_frecuente: servicio,          /* Guarda el primer servicio como favorito */
    fecha_registro:     new Date().toISOString()
  });
  return ref.id;
}

/* Actualiza el servicio mas solicitado del cliente
   Se actualiza cada vez que agenda una nueva cita */
async function actualizarServicioFrecuente(idCliente, servicio) {
  await db.collection("clientes").doc(idCliente).update({
    servicio_frecuente: servicio
  });
}

/* Funcion principal: obtiene un cliente existente o crea uno nuevo
   Si el telefono ya esta registrado, actualiza su servicio frecuente
   Si es cliente nuevo, lo registra en Firebase */
async function obtenerOCrearCliente(nombre_completo, telefono, servicio) {
  const existente = await buscarClientePorTelefono(telefono);
  if (existente) {
    /* Cliente ya registrado: actualiza su servicio y retorna su ID */
    await actualizarServicioFrecuente(existente.id, servicio);
    return existente.id;
  }
  /* Cliente nuevo: lo crea en Firebase y retorna el ID generado */
  return await crearCliente(nombre_completo, telefono, servicio);
}
