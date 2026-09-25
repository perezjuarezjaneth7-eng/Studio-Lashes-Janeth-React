/* ============================================================
   whatsappService.js — Confirmacion de cita por WhatsApp
   Abre WhatsApp con un mensaje pre-llenado al numero de Janeth
   Numero registrado en la entrevista con la duena del negocio
   ============================================================ */

/* Numero de WhatsApp de Janeth con codigo de pais Mexico (+52) */
const NUMERO_WHATSAPP = "529514963239";

/* Abre WhatsApp con un mensaje de confirmacion de la cita
   Recibe los datos de la cita y arma el mensaje automaticamente */
function enviarConfirmacionWhatsApp(nombre_completo, servicio, efecto, fecha, hora) {
  /* Si el servicio tiene efecto (extensiones), lo incluye en el mensaje */
  const lineaEfecto = efecto ? `\n✨ Efecto: ${efecto}` : "";

  /* Arma el mensaje completo que se enviara por WhatsApp */
  const mensaje =
`¡Hola! 💖 Bienvenida a Studio Lashes Janeth ✨
Gracias por comunicarte 😊
Recuerda que somos tu mejor opción 💅💖

Nueva cita confirmada:
👤 Nombre: ${nombre_completo}
💅 Servicio: ${servicio}${lineaEfecto}
📅 Fecha: ${fecha}
⏰ Hora: ${formatearHora(hora)}

Perfecto, Gracias por agendar con nosotros!😊

¡Será un placer atenderte y hacerte lucir increíble! 💕`;

  /* Espera 1.5 segundos para que el usuario vea el mensaje de confirmacion
     antes de que se abra WhatsApp */
  setTimeout(() => {
    window.open(
      "https://wa.me/" + NUMERO_WHATSAPP + "?text=" + encodeURIComponent(mensaje),
      "_blank"
    );
  }, 1500);
}
