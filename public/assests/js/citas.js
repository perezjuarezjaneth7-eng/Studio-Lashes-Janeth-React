/* ============================================================
   citas.js — Controlador del chat para agendar/reagendar citas
   Capa 2: Flujo del asistente de citas (logica de negocio)
   Recibe la accion del usuario, valida los datos y los guarda
   ============================================================ */

/* Objeto que guarda los datos de la cita que se esta agendando
   Se va llenando paso a paso conforme el usuario responde */
let estadoCita = {
  servicio: "",
  efecto:   "",
  nombre:   "",
  telefono: "",
  fecha:    "",
  hora:     ""
};

/* Guarda los datos de la cita que se quiere reagendar
   Se llena cuando el usuario elige la opcion "Reagendar" */
let citaAReagendar = null;

/* ── ABRIR / CERRAR EL CHAT ──────────────────────────────── */

/* Abre el modal del chat e inicia la conversacion */
function abrirAsistente() {
  document.getElementById("chatModal").style.display = "flex";
  iniciarChat();
}

/* Cierra el chat y reinicia todo el estado para dejarlo limpio */
function cerrarAsistente() {
  document.getElementById("chatModal").style.display = "none";
  document.getElementById("chatBody").innerHTML      = "";
  document.getElementById("opciones").innerHTML      = "";
  /* Reinicia los datos de la cita actual */
  estadoCita     = { servicio: "", efecto: "", nombre: "", telefono: "", fecha: "", hora: "" };
  citaAReagendar = null;
}

/* ── FUNCIONES DE UI DEL CHAT ────────────────────────────── */

/* Muestra un mensaje del asistente (burbuja izquierda) en el chat */
function enviarMensaje(texto) {
  const chat = document.getElementById("chatBody");
  const div  = document.createElement("div");
  div.className   = "mensaje";
  div.textContent = texto;
  chat.appendChild(div);
  /* Hace scroll automatico hacia el mensaje mas nuevo */
  chat.scrollTop  = chat.scrollHeight;
}

/* Muestra un mensaje del usuario (burbuja derecha) en el chat */
function enviarUsuario(texto) {
  const chat = document.getElementById("chatBody");
  const div  = document.createElement("div");
  div.className   = "mensaje usuario";
  div.textContent = texto;
  chat.appendChild(div);
  chat.scrollTop  = chat.scrollHeight;
}

/* Muestra una burbuja de "Escribiendo..." mientras se procesa la respuesta
   Retorna el elemento para poder eliminarlo despues */
function mostrarEscribiendo() {
  const chat = document.getElementById("chatBody");
  const div  = document.createElement("div");
  div.className   = "mensaje typing";
  div.textContent = "Escribiendo...";
  chat.appendChild(div);
  chat.scrollTop  = chat.scrollHeight;
  return div;
}

/* Muestra la burbuja de escribiendo y despues de 900ms la reemplaza
   con el mensaje real y las opciones (botones) correspondientes */
function responder(mensaje, opcionesHTML = "") {
  const typing = mostrarEscribiendo();
  setTimeout(() => {
    typing.remove();
    enviarMensaje(mensaje);
    if (opcionesHTML) document.getElementById("opciones").innerHTML = opcionesHTML;
  }, 900);
}

/* ── PASO 1: INICIO — mostrar opciones del menu principal ── */

/* Inicia o reinicia el chat mostrando el mensaje de bienvenida
   y los servicios disponibles para elegir */
function iniciarChat() {
  document.getElementById("chatBody").innerHTML = "";
  document.getElementById("opciones").innerHTML = "";
  citaAReagendar = null;

  responder(
    "¡Hola! 💖 Bienvenida a Studio Lashes Janeth ✨\nGracias por comunicarte \nRecuerda que somos tu mejor opción 💅💖\n\nPor favor elige el servicio que deseas 😊",
    /* Botones con los servicios disponibles */
    `<button onclick="seleccionarServicio('Extensiones de pestanas - Aplicacion nueva')">👁️ Extensiones — Aplicación nueva</button>
     <button onclick="seleccionarServicio('Extensiones de pestanas - Aplicacion nueva con Retiro')">👁️ Extensiones — Aplicación nueva + Retiro</button>
     <button onclick="seleccionarServicio('Extensiones de pestanas - Retoque')">👁️ Extensiones — Retoque</button>
     <button onclick="seleccionarServicio('Extensiones de pestanas - Retiro')">👁️ Extensiones — Retiro</button>
     <button onclick="seleccionarServicio('Depilacion de cejas')">✨ Depilación de cejas</button>
     <button onclick="seleccionarServicio('Laminado de cejas')">✨ Laminado de cejas</button>
     <button onclick="seleccionarServicio('Maquillaje profesional (incluye peinado)')">💄 Maquillaje profesional</button>`
  );
}

/* ── FLUJO: AGENDAR CITA NUEVA ───────────────────────────── */

/* Inicia el flujo de agendar una cita nueva desde el menu */
function iniciarAgendarCita() {
  enviarUsuario("Agendar nueva cita");
  responder(
    "¿Qué servicio deseas? 💅",
    `<button onclick="seleccionarServicio('Extensiones de pestanas - Aplicacion nueva')">👁️ Extensiones — Aplicación nueva</button>
     <button onclick="seleccionarServicio('Extensiones de pestanas - Aplicacion nueva con Retiro')">👁️ Extensiones — Aplicación nueva + Retiro</button>
     <button onclick="seleccionarServicio('Extensiones de pestanas - Retoque')">👁️ Extensiones — Retoque</button>
     <button onclick="seleccionarServicio('Extensiones de pestanas - Retiro')">👁️ Extensiones — Retiro</button>
     <button onclick="seleccionarServicio('Depilacion de cejas')">✨ Depilación de cejas</button>
     <button onclick="seleccionarServicio('Laminado de cejas')">✨ Laminado de cejas</button>
     <button onclick="seleccionarServicio('Maquillaje profesional (incluye peinado)')">💄 Maquillaje profesional</button>`
  );
}

/* ── PASO 2: Servicio elegido — pedir efecto si aplica ───── */
/* Lista de efectos disponibles para extensiones de pestanas*/
const EFECTOS_PESTANAS = [
  "Clasicas",
  "Efecto Rimel",
  "Hibridas",
  "Volumen ruso",
  "Volumen Hawaiano",
  "Efecto color"
];
/* Guarda el servicio seleccionado y decide si pedir efecto o ir al nombre
   Los servicios de extensiones (excepto retiro puro) tienen efectos */
function seleccionarServicio(s) {
  document.getElementById("opciones").innerHTML = "";
  estadoCita.servicio = s;
  enviarUsuario(s);

  /* Solo pide efecto si es extension de pestanas y no es solo retiro */
  if (s.startsWith("Extensiones de pestanas") && !s.includes("Retiro")) {
    const botones = EFECTOS_PESTANAS
      .map(e => `<button onclick="seleccionarEfecto('${e}')">${e}</button>`)
      .join("");
    responder("¿Qué efecto deseas para tus extensiones? 💕", botones);
  } else {
    /* Servicios sin efecto van directo a pedir el nombre */
    estadoCita.efecto = "";
    pedirNombre();
  }
}

/* ── PASO 2b: Guardar el efecto elegido ──────────────────── */

/* Guarda el efecto de extensiones seleccionado y pasa al paso del nombre */
function seleccionarEfecto(e) {
  document.getElementById("opciones").innerHTML = "";
  estadoCita.efecto = e;
  enviarUsuario(e);
  pedirNombre();
}

/* ── PASO 3: Pedir nombre completo del cliente ───────────── */

/* Muestra el campo para que el usuario escriba su nombre completo */
function pedirNombre() {
  responder(
    "Perfecto 😃👍 ¿Cuál es tu nombre completo?",
    `<input id="nombreInput" placeholder="Tu nombre completo" autocomplete="off" maxlength="50">
     <button onclick="guardarNombre()">Continuar ➡️</button>`
  );
}

/* Valida que el nombre no este vacio y lo guarda en el estado */
function guardarNombre() {
  const val = document.getElementById("nombreInput").value.trim();
  if (!val) { alert("Por favor escribe tu nombre 😊"); return; }
  estadoCita.nombre = val;
  enviarUsuario(val);
  pedirTelefono();
}

/* ── PASO 4: Pedir telefono ──────────────────────────────── */

/* Muestra el campo para ingresar el telefono de 10 digitos */
function pedirTelefono() {
  setTimeout(() => {
    /* Saluda al usuario por su nombre antes de pedir el telefono */
    enviarMensaje("Mucho gusto, " + estadoCita.nombre + " 😊");
    setTimeout(() => {
      responder(
        "¿Cuál es tu número de teléfono? 📱",
        /* El input solo acepta numeros gracias al evento onkeypress */
        `<input id="telefonoInput" placeholder="10 dígitos" type="tel" maxlength="10" pattern="[0-9]*" inputmode="numeric" autocomplete="off" onkeypress="return event.charCode >= 48 && event.charCode <= 57">
         <button onclick="guardarTelefono()">Continuar ➡️</button>`
      );
    }, 600);
  }, 400);
}

/* Valida que el telefono tenga exactamente 10 digitos y lo guarda */
function guardarTelefono() {
  const val = document.getElementById("telefonoInput").value.trim();
  if (!val || val.length < 10) { alert("Ingresa un teléfono de 10 dígitos 📱"); return; }
  estadoCita.telefono = val;
  enviarUsuario(val);
  pedirFecha();
}

/* ── PASO 5: Pedir fecha de la cita ──────────────────────── */

/* Muestra el calendario para elegir la fecha de la cita
   El atributo min bloquea fechas pasadas automaticamente */
function pedirFecha() {
  /* Calcula la fecha de hoy en formato YYYY-MM-DD para el atributo min */
  const ahora = new Date();
  const hoy = ahora.getFullYear() + "-" +
    String(ahora.getMonth() + 1).padStart(2, "0") + "-" +
    String(ahora.getDate()).padStart(2, "0");

  responder(
    "Selecciona la fecha de tu cita 📅",
    `<input type="date" id="fechaInput" min="${hoy}" onchange="validarDomingo(this)">
     <button onclick="guardarFecha()">Continuar ➡️</button>`
  );
}

/* Valida visualmente que no se seleccione un fin de semana
   Se activa cada vez que el usuario cambia la fecha en el calendario */
function validarDomingo(input) {
  const fecha = new Date(input.value + "T00:00:00");
  /* getDay() retorna 0 para domingo y 6 para sabado */
  if (fecha.getDay() === 0 || fecha.getDay() === 6) {
    input.value = "";   /* Limpia la seleccion invalida */
    input.style.border = "2px solid #e53935";   /* Borde rojo de error */
    setTimeout(() => {
      responder("Los fines de semana no hay servicio 😊 Por favor elige un día entre lunes y viernes 📅");
      input.style.border = "";   /* Quita el borde rojo despues del mensaje */
    }, 100);
  }
}

/* Valida la fecha seleccionada y avanza al siguiente paso */
function guardarFecha() {
  const val = document.getElementById("fechaInput").value;
  if (!val) { alert("Selecciona una fecha 📅"); return; }

  /* Verifica que la fecha sea valida (no pasada, no fin de semana) */
  const resultado = esFechaValida(val);
  if (!resultado.valida && resultado.motivo === "pasado") {
    alert("La fecha no puede ser en el pasado"); return;
  }
  if (!resultado.valida && resultado.motivo === "fin_de_semana") {
    alert("Los fines de semana no hay servicio 😊 Por favor elige un día entre lunes y viernes"); return;
  }

  estadoCita.fecha = val;
  enviarUsuario(val);
  mostrarHorariosDisponibles();
}

/* ── PASO 6: Mostrar horarios disponibles ────────────────── */

/* Consulta Firebase para ver que horas ya estan ocupadas ese dia
   y muestra solo los slots que estan libres */
async function mostrarHorariosDisponibles() {
  responder("Consultando horarios disponibles... ⏳");

  try {
    /* Obtiene todas las citas activas del dia seleccionado */
    const citasDelDia = await obtenerCitasDelDia(estadoCita.fecha);
    /* Genera la lista de horas libres segun las citas existentes y el servicio */
    const disponibles = generarHorariosDisponibles(citasDelDia, estadoCita.servicio, estadoCita.fecha);

    if (disponibles.length === 0) {
      /* Si no hay ninguna hora libre, ofrece elegir otro dia */
      responder(
        "Lo sentimos 😥 no hay horarios disponibles para ese día. ¿Quieres elegir otra fecha?",
        `<button onclick="pedirFecha()">Elegir otra fecha 📅</button>`
      );
      return;
    }

    /* Crea un boton por cada hora disponible */
    const botones = disponibles
      .map(h => `<button onclick="seleccionarHora('${h}')">${formatearHora(h)}</button>`)
      .join("");

    responder("¿A qué hora te queda mejor? ⏰ (Solo aparecen los horarios libres)", botones);
  } catch (err) {
    console.error("Error al obtener citas:", err);
    responder("Ocurrió un error al consultar horarios 😥 Intenta de nuevo.");
  }
}

/* ── PASO 7: Hora seleccionada — mostrar resumen ─────────── */

/* Guarda la hora y muestra el resumen completo de la cita para confirmar */
function seleccionarHora(h) {
  document.getElementById("opciones").innerHTML = "";
  estadoCita.hora = h;
  enviarUsuario(formatearHora(h));

  /* Incluye la linea del efecto solo si el servicio tiene efecto */
  const lineaEfecto = estadoCita.efecto ? `\n✨ Efecto: ${estadoCita.efecto}` : "";

  responder(
    `Resumen de tu cita:\n👤 ${estadoCita.nombre}\n📱 ${estadoCita.telefono}\n💅 ${estadoCita.servicio}${lineaEfecto}\n📅 ${estadoCita.fecha}\n⏰ ${formatearHora(h)}\n\n¿Confirmas tu cita? 😊`,
    `<button onclick="confirmarCita()">Sí, confirmar ✅</button>
     <button onclick="cancelarCita()">Cancelar ❌</button>`
  );
}

/* ── PASO 8: Guardar cita en Firebase y abrir WhatsApp ───── */

/* Guarda todos los datos de la cita en Firebase y abre WhatsApp
   Primero crea o actualiza el cliente, luego guarda la cita */
async function confirmarCita() {
  /* Limpia los botones para evitar que el usuario haga doble click */
  document.getElementById("opciones").innerHTML = "";
  responder("Guardando tu cita... ⏳");

  try {
    /* Obtiene el ID del cliente (existente o nuevo) */
    const idCliente = await obtenerOCrearCliente(
      estadoCita.nombre,
      estadoCita.telefono,
      estadoCita.servicio
    );

    /* Guarda la cita en Firebase con todos los datos */
    await guardarCita(
      idCliente,
      estadoCita.nombre,
      estadoCita.telefono,
      estadoCita.servicio,
      estadoCita.efecto,
      estadoCita.fecha,
      estadoCita.hora
    );

    responder("¡Cita registrada! 🎉 Abriendo WhatsApp para confirmarte...");

    /* Abre WhatsApp con el mensaje de confirmacion automatico */
    enviarConfirmacionWhatsApp(
      estadoCita.nombre,
      estadoCita.servicio,
      estadoCita.efecto,
      estadoCita.fecha,
      estadoCita.hora
    );

  } catch (err) {
    console.error("Error al guardar cita:", err);
    responder("Ocurrió un error al guardar tu cita 😥 Intenta de nuevo.");
  }
}

/* ── FLUJO: REAGENDAR CITA EXISTENTE ─────────────────────── */

/* Inicia el flujo de reagendar pidiendo nombre y telefono para buscar la cita */
function iniciarReagendarCita() {
  enviarUsuario("Reagendar mi cita");
  citaAReagendar = null;
  responder(
    "Para encontrar tu cita necesito tus datos 🔍\n¿Cuál es tu nombre completo?",
    `<input id="nombreReagendar" placeholder="Tu nombre completo" autocomplete="off" maxlength="50">
     <button onclick="guardarNombreReagendar()">Continuar ➡️</button>`
  );
}

/* Guarda el nombre del cliente que quiere reagendar */
function guardarNombreReagendar() {
  const val = document.getElementById("nombreReagendar").value.trim();
  if (!val) { alert("Por favor escribe tu nombre 😊"); return; }
  enviarUsuario(val);
  citaAReagendar = { nombre: val };
  responder(
    "¿Cuál es tu número de teléfono? 📱",
    `<input id="telefonoReagendar" placeholder="10 dígitos" type="tel" maxlength="10" pattern="[0-9]*" inputmode="numeric" autocomplete="off" onkeypress="return event.charCode >= 48 && event.charCode <= 57">
     <button onclick="buscarCitaParaReagendar()">Buscar mi cita 🔍</button>`
  );
}

/* Busca la cita en Firebase usando nombre y telefono del cliente */
async function buscarCitaParaReagendar() {
  const tel = document.getElementById("telefonoReagendar").value.trim();
  if (!tel || tel.length < 10) { alert("Ingresa un teléfono de 10 dígitos 📱"); return; }
  enviarUsuario(tel);
  citaAReagendar.telefono = tel;

  responder("Buscando tu cita... ⏳");

  try {
    /* Busca la cita pendiente con esos datos en Firebase */
    const cita = await buscarCitaPorNombreYTelefono(citaAReagendar.nombre, tel);

    if (!cita) {
      /* No se encontro ninguna cita con esos datos */
      responder(
        "No encontramos una cita pendiente con esos datos 😥\n¿Deseas agendar una cita nueva?",
        `<button onclick="iniciarAgendarCita()">📅 Agendar nueva cita</button>
         <button onclick="iniciarChat()">🔙 Volver al inicio</button>`
      );
      return;
    }

    /* Verifica que falte mas de 1 hora para la cita (regla del negocio) */
    const ahora      = new Date();
    const fechaHora  = new Date(cita.fecha + "T" + cita.hora + ":00");
    const diferencia = (fechaHora - ahora) / (1000 * 60); /* Diferencia en minutos */

    if (diferencia < 60) {
      /* Si falta menos de 1 hora no se puede reagendar en linea */
      responder(
        "Lo sentimos 😥 solo se puede reagendar con al menos 1 hora de anticipación.\nContacta a Janeth directamente por WhatsApp.",
        `<button onclick="iniciarChat()">🔙 Volver al inicio</button>`
      );
      return;
    }

    /* Verifica que la cita no haya sido reagendada antes (solo 1 vez permitida) */
    if (cita.estado === "modificada") {
      responder(
        "Tu cita ya fue reagendada una vez 😊\nPara cambiarla nuevamente contacta a Janeth directamente por WhatsApp.",
        `<button onclick="iniciarChat()">🔙 Volver al inicio</button>`
      );
      return;
    }

    /* Guarda los datos de la cita encontrada para usarlos al confirmar */
    citaAReagendar.id       = cita.id;
    citaAReagendar.servicio = cita.servicio;
    citaAReagendar.hora     = cita.hora;

    const lineaEfecto = cita.efecto ? `\n✨ Efecto: ${cita.efecto}` : "";

    /* Muestra la cita encontrada y pide la nueva fecha */
    responder(
      `Encontramos tu cita 🎉\n💅 Servicio: ${cita.servicio}${lineaEfecto}\n📅 Fecha actual: ${cita.fecha}\n⏰ Hora: ${formatearHora(cita.hora)}\n\n¿A qué fecha deseas cambiarla?`,
      pedirFechaReagendar()
    );

  } catch (err) {
    console.error("Error al buscar cita:", err);
    responder("Ocurrió un error al buscar tu cita 😥 Intenta de nuevo.");
  }
}

/* Muestra el calendario para elegir la nueva fecha al reagendar
   Retorna cadena vacia porque los botones se insertan con setTimeout */
function pedirFechaReagendar() {
  const hoy = new Date().toISOString().split("T")[0];
  setTimeout(() => {
    document.getElementById("opciones").innerHTML =
      `<input type="date" id="fechaReagendar" min="${hoy}" onchange="validarDomingoReagendar(this)">
       <button onclick="guardarFechaReagendar()">Continuar ➡️</button>`;
  }, 950);
  return "";
}

/* Valida que la nueva fecha al reagendar no sea fin de semana */
function validarDomingoReagendar(input) {
  const fecha = new Date(input.value + "T00:00:00");
  if (fecha.getDay() === 0 || fecha.getDay() === 6) {
    input.value = "";
    input.style.border = "2px solid #e53935";
    setTimeout(() => {
      responder("Los fines de semana no hay servicio 😊 Por favor elige un día entre lunes y viernes 📅");
      input.style.border = "";
    }, 100);
  }
}

/* Valida la nueva fecha elegida para reagendar y consulta los horarios disponibles */
async function guardarFechaReagendar() {
  const fecha = document.getElementById("fechaReagendar").value;
  if (!fecha) { alert("Selecciona una fecha 📅"); return; }

  const resultado = esFechaValida(fecha);
  if (!resultado.valida && resultado.motivo === "pasado") {
    alert("La fecha no puede ser en el pasado"); return;
  }
  if (!resultado.valida && resultado.motivo === "fin_de_semana") {
    alert("Los fines de semana no hay servicio 😊 Por favor elige un día entre lunes y viernes"); return;
  }

  enviarUsuario(fecha);
  /* CORRECCIÓN BUG: guardamos la fecha ANTES de consultar los horarios */
  citaAReagendar.nuevaFecha = fecha;

  responder("Consultando horarios disponibles... ⏳");

  try {
    const citasDelDia = await obtenerCitasDelDia(fecha);
    /* CORRECCIÓN BUG: usamos citaAReagendar.nuevaFecha (ya asignada) en vez de undefined */
    const disponibles = generarHorariosDisponibles(citasDelDia, citaAReagendar.servicio, citaAReagendar.nuevaFecha);

    if (disponibles.length === 0) {
      responder(
        "No hay horarios disponibles para ese día 😥 ¿Quieres elegir otra fecha?",
        /* CORRECCIÓN BUG: se usaba un ID duplicado "fechaReagendar"; se mantiene consistente */
        `<input type="date" id="fechaReagendar" min="${new Date().toISOString().split("T")[0]}" onchange="validarDomingoReagendar(this)">
         <button onclick="guardarFechaReagendar()">Continuar ➡️</button>`
      );
      return;
    }

    /* Crea un boton por cada hora disponible para el reagendado */
    const botones = disponibles
      .map(h => `<button onclick="seleccionarHoraReagendar('${h}')">${formatearHora(h)}</button>`)
      .join("");

    responder("¿A qué hora deseas tu nueva cita? ⏰", botones);

  } catch (err) {
    console.error("Error al consultar horarios:", err);
    responder("Ocurrió un error 😥 Intenta de nuevo.");
  }
}

/* Guarda la nueva hora elegida y muestra el resumen del cambio */
function seleccionarHoraReagendar(h) {
  document.getElementById("opciones").innerHTML = "";
  citaAReagendar.nuevaHora = h;
  enviarUsuario(formatearHora(h));

  responder(
    `¿Confirmas el cambio de tu cita?\n💅 ${citaAReagendar.servicio}\n📅 Nueva fecha: ${citaAReagendar.nuevaFecha}\n⏰ Nueva hora: ${formatearHora(h)}`,
    `<button onclick="confirmarReagendar()">Sí, confirmar ✅</button>
     <button onclick="iniciarChat()">Cancelar ❌</button>`
  );
}

/* Guarda el reagendado en Firebase y abre WhatsApp con la confirmacion */
async function confirmarReagendar() {
  document.getElementById("opciones").innerHTML = "";
  responder("Actualizando tu cita... ⏳");

  try {
    /* Actualiza la cita en Firebase con la nueva fecha y hora */
    await modificarCita(citaAReagendar.id, citaAReagendar.nuevaFecha, citaAReagendar.nuevaHora);

    responder("¡Cita reagendada exitosamente! 🎉 Abriendo WhatsApp para confirmarte...");

    /* Envia confirmacion por WhatsApp con los datos actualizados */
    enviarConfirmacionWhatsApp(
      citaAReagendar.nombre,
      citaAReagendar.servicio,
      "",
      citaAReagendar.nuevaFecha,
      citaAReagendar.nuevaHora
    );

    /* Limpia el objeto de reagendar despues de confirmar */
    citaAReagendar = null;

  } catch (err) {
    console.error("Error al reagendar:", err);
    responder("Ocurrió un error al reagendar tu cita 😥 Intenta de nuevo.");
  }
}

/* ── CANCELAR Y REINICIAR EL CHAT ────────────────────────── */

/* Cancela la cita en progreso y vuelve al inicio del chat */
function cancelarCita() {
  /* Reinicia todos los datos de la cita */
  estadoCita     = { servicio: "", efecto: "", nombre: "", telefono: "", fecha: "", hora: "" };
  citaAReagendar = null;
  document.getElementById("chatBody").innerHTML = "";
  document.getElementById("opciones").innerHTML = "";
  iniciarChat();
}

/* ── EXPORTAR FUNCIONES AL OBJETO WINDOW ─────────────────── */
/* Necesario para que el HTML pueda llamar estas funciones desde los onclick */
window.abrirAsistente           = abrirAsistente;
window.cerrarAsistente          = cerrarAsistente;
window.iniciarAgendarCita       = iniciarAgendarCita;
window.iniciarReagendarCita     = iniciarReagendarCita;
window.seleccionarServicio      = seleccionarServicio;
window.seleccionarEfecto        = seleccionarEfecto;
window.guardarNombre            = guardarNombre;
window.guardarTelefono          = guardarTelefono;
window.guardarFecha             = guardarFecha;
window.seleccionarHora          = seleccionarHora;
window.confirmarCita            = confirmarCita;
window.cancelarCita             = cancelarCita;
window.guardarNombreReagendar   = guardarNombreReagendar;
window.buscarCitaParaReagendar  = buscarCitaParaReagendar;
window.guardarFechaReagendar    = guardarFechaReagendar;
window.seleccionarHoraReagendar = seleccionarHoraReagendar;
window.confirmarReagendar       = confirmarReagendar;
window.validarDomingo           = validarDomingo;
window.validarDomingoReagendar  = validarDomingoReagendar;
