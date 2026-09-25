/* ============================================================
   horarios.js — Logica de duraciones y generacion de horarios
   Calcula que horas estan disponibles segun las citas ya agendadas
   Turnos de atencion: 9:00-12:00 y 16:00-21:00 (lunes a viernes)
   ============================================================ */

/* Variable global donde se guardan las duraciones de cada servicio
   Se llena desde Firebase al iniciar la pagina */
let DURACIONES = {};

/* Carga los servicios y sus duraciones desde la coleccion "servicios" en Firebase */
async function cargarServicios() {
  try {
    const snap = await db.collection("servicios").get();
    /* Por cada servicio guardado en Firebase, guarda su duracion en minutos */
    snap.forEach(doc => {
      const data = doc.data();
      DURACIONES[data.nombre] = data.duracion;
    });
    console.log("✅ Servicios cargados desde Firebase:", DURACIONES);
  } catch (err) {
    console.error("❌ Error al cargar servicios:", err);
  }
}



/* Turnos de atencion: manana (9:00-12:00) y tarde (16:00-21:00)
   Los valores estan en minutos para facilitar los calculos */
const TURNOS = [
  { inicio: 9  * 60, fin: 12 * 60 },   /* Turno manana: 9:00 AM a 12:00 PM */
  { inicio: 16 * 60, fin: 21 * 60 }    /* Turno tarde: 4:00 PM a 9:00 PM   */
];

/* Convierte una hora en formato "HH:MM" a minutos totales
   Ejemplo: "09:30" -> 570 minutos */
function horaAMinutos(hora) {
  const [h, m] = hora.split(":").map(Number);
  return h * 60 + m;
}

/* Convierte minutos totales a formato "HH:MM"
   Ejemplo: 570 -> "09:30" */
function minutosAHora(min) {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

/* Convierte hora en formato 24h ("HH:MM") a formato 12h con AM/PM
   para mostrarla de forma mas amigable al usuario
   Ejemplo: "13:30" -> "1:30 PM" */
function formatearHora(hora24) {
  const [h, m] = hora24.split(":").map(Number);
  const periodo = h >= 12 ? "PM" : "AM";
  const h12     = h % 12 || 12;
  return `${h12}:${String(m).padStart(2, "0")} ${periodo}`;
}

/* Genera la lista de horarios libres para una fecha y servicio dados
   Recibe las citas ya existentes ese dia y descarta los slots ocupados */
function generarHorariosDisponibles(citasExistentes, servicioSeleccionado, fechaSeleccionada) {
  /* Obtiene la duracion del servicio; si no se encuentra, usa 60 min por defecto */
  const duracion    = DURACIONES[servicioSeleccionado] || 60;
  const disponibles = [];

  /* Calcula la fecha de hoy en formato "YYYY-MM-DD" para comparar */
  const ahora   = new Date();
  const hoyStr  = ahora.getFullYear() + "-" +
    String(ahora.getMonth() + 1).padStart(2, "0") + "-" +
    String(ahora.getDate()).padStart(2, "0");

  /* Verifica si la fecha seleccionada es hoy para bloquear horas pasadas */
  const esHoy       = fechaSeleccionada === hoyStr;
  const minutoAhora = esHoy ? (ahora.getHours() * 60 + ahora.getMinutes()) : 0;

  /* Recorre cada turno del dia en intervalos de 30 minutos */
  for (const turno of TURNOS) {
    for (let t = turno.inicio; t <= turno.fin; t += 30) {
      const finNuevo = t + duracion;

      /* Descarta el slot si el servicio no cabe antes del fin del turno */
      if (finNuevo > turno.fin) continue;

      /* Si es hoy, descarta los horarios que ya pasaron */
      if (esHoy && t <= minutoAhora) continue;

      /* Revisa si el slot choca con alguna cita ya existente */
      let libre = true;
      for (const cita of citasExistentes) {
        const inicioExistente = horaAMinutos(cita.hora);
        const finExistente    = inicioExistente + (DURACIONES[cita.servicio] || 60);
        /* Si hay traslape entre la cita nueva y una existente, el slot no esta libre */
        if (t < finExistente && finNuevo > inicioExistente) {
          libre = false;
          break;
        }
      }
      /* Solo agrega el slot si esta completamente libre */
      if (libre) disponibles.push(minutosAHora(t));
    }
  }
  return disponibles;
}

/* Verifica que una hora este dentro del horario de atencion
   Retorna un objeto indicando si es valido y por que no si falla */
function estaEnHorario(hora, servicioSeleccionado) {
  const duracion = DURACIONES[servicioSeleccionado] || 60;
  const inicio   = horaAMinutos(hora);
  const fin      = inicio + duracion;

  /* Verifica que el inicio y el fin del servicio quepan dentro de algun turno */
  for (const turno of TURNOS) {
    if (inicio >= turno.inicio && fin <= turno.fin) return { valido: true };
  }

  /* Devuelve el tipo de error segun en que parte del dia esta la hora */
  if (inicio < TURNOS[0].inicio)                            return { valido: false, tipo: "antes_apertura" };
  if (inicio >= TURNOS[0].fin && inicio < TURNOS[1].inicio) return { valido: false, tipo: "descanso" };
  return { valido: false, tipo: "despues_cierre" };
}
