/* ============================================================
   validaciones.js — Validacion de disponibilidad y fechas
   Evita citas duplicadas y fechas invalidas (pasado / fin de semana)
   Esta es la logica critica del negocio
   ============================================================ */

/* Consulta Firebase y verifica si un horario ya esta ocupado
   Retorna true si el slot esta tomado, false si esta libre */
async function validarDisponibilidad(fecha, hora, servicio) {
  /* Calcula el rango de tiempo que ocuparia el nuevo servicio */
  const duracion    = DURACIONES[servicio] || 60;
  const inicioNuevo = horaAMinutos(hora);
  const finNuevo    = inicioNuevo + duracion;

  /* Trae todas las citas de ese dia desde Firebase */
  const snap = await db.collection("citas")
    .where("fecha", "==", fecha)
    .get();

  let ocupado = false;
  snap.forEach(doc => {
    const c = doc.data();
    /* Ignora las citas canceladas, no bloquean el horario */
    if (c.estado === "cancelada") return;

    const inicioExistente = horaAMinutos(c.hora);
    const finExistente    = inicioExistente + (DURACIONES[c.servicio] || 60);

    /* Comprueba si hay traslape entre la cita nueva y la existente */
    if (inicioNuevo < finExistente && finNuevo > inicioExistente) {
      ocupado = true;
    }
  });
  return ocupado;
}

/* Obtiene todas las citas activas de un dia (excluye las canceladas)
   Se usa para generar los horarios disponibles en el chat */
async function obtenerCitasDelDia(fecha) {
  const snap  = await db.collection("citas").where("fecha", "==", fecha).get();
  const citas = [];
  snap.forEach(doc => {
    const c = doc.data();
    /* Solo incluye citas que no esten canceladas */
    if (c.estado !== "cancelada") citas.push({ id: doc.id, ...c });
  });
  return citas;
}

/* Valida que la fecha seleccionada no sea en el pasado ni en fin de semana
   Retorna un objeto con { valida: true/false, motivo: "..." } */
function esFechaValida(fecha) {
  /* Establece la hora de hoy a medianoche para comparar solo fechas */
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);

  /* Crea la fecha seleccionada como medianoche local para evitar problemas de zona horaria */
  const seleccionada = new Date(fecha + "T00:00:00");

  /* Rechaza fechas que ya pasaron */
  if (seleccionada < hoy) return { valida: false, motivo: "pasado" };

  /* Rechaza sabados (6) y domingos (0) porque no hay servicio */
  if (seleccionada.getDay() === 0 || seleccionada.getDay() === 6) {
    return { valida: false, motivo: "fin_de_semana" };
  }

  return { valida: true };
}
