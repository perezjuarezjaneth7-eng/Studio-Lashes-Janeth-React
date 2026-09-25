import { useState, useEffect, useRef } from "react"
import {
  collection,
  getDocs,
  addDoc,
  query,
  where,
  doc,
  updateDoc,
} from "firebase/firestore"

import { db } from "../firebase"
const mensajeInicial = {
  tipo: "asistente",
  texto:
    "¡Hola! 💖 Bienvenida a Studio Lashes Janeth ✨\n" +
    "Gracias por comunicarte 😊\n" +
    "Recuerda que somos tu mejor opción 💅💖\n\n" +
    "Por favor elige el servicio que deseas 😊",
}

function AsistenteCitas({ abierto, cerrar }) {
  const [paso, setPaso] = useState("servicio")

  const [servicio, setServicio] = useState("")
  const [efecto, setEfecto] = useState("")
  const [nombre, setNombre] = useState("")
  const [telefono, setTelefono] = useState("")
  const [fecha, setFecha] = useState("")
  const [hora, setHora] = useState("")
  const [horariosDisponibles, setHorariosDisponibles] = useState([])
  const [citaReagendar, setCitaReagendar] = useState(null)
  const [mensajes, setMensajes] = useState([mensajeInicial])

  const chatBodyRef = useRef(null)

  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTop =
        chatBodyRef.current.scrollHeight
    }
  }, [mensajes])

  const agregarMensaje = (tipo, texto) => {
    setMensajes((anteriores) => [
      ...anteriores,
      { tipo, texto },
    ])
  }

  const seleccionarServicio = (servicioSeleccionado) => {
    setServicio(servicioSeleccionado)

    agregarMensaje("usuario", servicioSeleccionado)

    if (
      servicioSeleccionado.startsWith(
        "Extensiones de pestanas"
      ) &&
      !servicioSeleccionado.includes("Retiro")
    ) {
      agregarMensaje(
        "asistente",
        "¿Qué efecto deseas para tus extensiones? 💖"
      )

      setPaso("efecto")
    } else {
      agregarMensaje(
        "asistente",
        "Perfecto 😊👍 ¿Cuál es tu nombre completo?"
      )

      setPaso("nombre")
    }
  }

  const seleccionarEfecto = (efectoSeleccionado) => {
    setEfecto(efectoSeleccionado)

    agregarMensaje("usuario", efectoSeleccionado)

    agregarMensaje(
      "asistente",
      "Perfecto 😊👍 ¿Cuál es tu nombre completo?"
    )

    setPaso("nombre")
  }

  const guardarNombre = () => {
    const nombreLimpio = nombre.trim()

    if (nombreLimpio === "") {
      return
    }

    agregarMensaje("usuario", nombreLimpio)

    agregarMensaje(
      "asistente",
      `Mucho gusto, ${nombreLimpio} 😊`
    )

    agregarMensaje(
      "asistente",
      "¿Cuál es tu número de teléfono? 📱"
    )

    setPaso("telefono")
  }

  const guardarTelefono = () => {
    const telefonoLimpio = telefono.trim()

    if (telefonoLimpio.length !== 10) {
      agregarMensaje(
        "asistente",
        "Por favor escribe un número de teléfono de 10 dígitos 😊"
      )
      return
    }

    agregarMensaje("usuario", telefonoLimpio)

    agregarMensaje(
      "asistente",
      "Perfecto 💖 Ahora selecciona la fecha que deseas para tu cita."
    )

    setPaso("fecha")
  }
const guardarFecha = async () => {
  if (!fecha) {
    agregarMensaje(
      "asistente",
      "Por favor selecciona una fecha 😊"
    )
    return
  }

  const [anio, mes, dia] = fecha.split("-").map(Number)
  const fechaSeleccionada = new Date(anio, mes - 1, dia)

  const hoy = new Date()
  hoy.setHours(0, 0, 0, 0)

  if (fechaSeleccionada < hoy) {
    agregarMensaje(
      "asistente",
      "La fecha seleccionada ya pasó. Por favor elige otra fecha 😊"
    )
    return
  }

  const diaSemana = fechaSeleccionada.getDay()

  if (diaSemana === 0 || diaSemana === 6) {
    agregarMensaje(
      "asistente",
      "No tenemos servicio los fines de semana 😊 Por favor elige una fecha de lunes a viernes."
    )
    return
  }

  try {
    /* Obtener duración de los servicios */
    const serviciosSnapshot = await getDocs(
      collection(db, "servicios")
    )

    const duraciones = {}

    serviciosSnapshot.forEach((documento) => {
      const datos = documento.data()

      if (datos.nombre) {
        duraciones[datos.nombre] =
          Number(datos.duracion) || 60
      }
    })

    /* Obtener las citas reales de la fecha seleccionada */
    const consultaCitas = query(
      collection(db, "citas"),
      where("fecha", "==", fecha)
    )

    const citasSnapshot = await getDocs(consultaCitas)

    const citasDelDia = citasSnapshot.docs
      .map((documento) => ({
        id: documento.id,
        ...documento.data(),
      }))
      .filter((cita) => cita.estado !== "cancelada")

    /* Duración del servicio seleccionado */
    const duracionServicio =
      duraciones[servicio] || 60

    const horaAMinutos = (horaTexto) => {
      const [horas, minutos] =
        horaTexto.split(":").map(Number)

      return horas * 60 + minutos
    }

    const minutosAHora = (minutosTotales) => {
      const horas = Math.floor(minutosTotales / 60)
      const minutos = minutosTotales % 60

      return `${String(horas).padStart(2, "0")}:${String(
        minutos
      ).padStart(2, "0")}`
    }

    
    const horariosBase = [
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
  "20:00",
  "21:00",
]

const disponibles = horariosBase.filter((horario) => {
  const inicio = horaAMinutos(horario)
  const finNuevaCita = inicio + duracionServicio

  for (const cita of citasDelDia) {
    if (!cita.hora) continue

    const inicioCita = horaAMinutos(cita.hora)
    const duracionCita = duraciones[cita.servicio] || 60
    const finCita = inicioCita + duracionCita

    const seCruzan =
      inicio < finCita &&
      finNuevaCita > inicioCita

    if (seCruzan) {
      return false
    }
  }

  return true
})

    setHorariosDisponibles(disponibles)

    agregarMensaje("usuario", fecha)

    if (disponibles.length === 0) {
      agregarMensaje(
        "asistente",
        "Lo siento 😔 No hay horarios disponibles para esta fecha. Por favor selecciona otro día."
      )
      return
    }

    agregarMensaje(
      "asistente",
      "Perfecto 💖 Estos son los horarios disponibles para tu cita:"
    )

    setPaso("hora")
  } catch (error) {
    console.error(
      "Error al consultar los horarios:",
      error
    )

    agregarMensaje(
      "asistente",
      "Ocurrió un problema al consultar los horarios. Por favor intenta nuevamente."
    )
  }
}

const seleccionarHora = (horaSeleccionada) => {
  setHora(horaSeleccionada)
  agregarMensaje("usuario", horaSeleccionada)

  const [horas, minutos] = horaSeleccionada.split(":").map(Number)
  const periodo = horas >= 12 ? "PM" : "AM"
  const hora12 = horas % 12 || 12
  const horaFormateada =
    `${hora12}:${String(minutos).padStart(2, "0")} ${periodo}`

  agregarMensaje(
    "asistente",
    `Resumen de tu cita:
👤 ${nombre}
📱 ${telefono}
💅 ${servicio}${efecto ? ` ✨ Efecto: ${efecto}` : ""}
📅 ${fecha}
⏰ ${horaFormateada}

¿Confirmas tu cita? 😊`
  )

  setPaso("confirmar")
}

const confirmarCita = async () => {
  try {
    setPaso("guardando")

    await addDoc(collection(db, "citas"), {
      nombre: nombre.trim(),
      telefono: telefono.trim(),
      servicio: servicio,
      efecto: efecto || "",
      fecha: fecha,
      hora: hora,
      estado: "pendiente",
      fecha_registro: new Date().toISOString(),
    })

    agregarMensaje(
      "asistente",
      "¡Tu cita ha sido confirmada! 💖✨"
    )

   const [horasWhatsApp, minutosWhatsApp] = hora.split(":").map(Number)
const periodoWhatsApp = horasWhatsApp >= 12 ? "PM" : "AM"
const hora12WhatsApp = horasWhatsApp % 12 || 12

const horaWhatsApp =
  `${hora12WhatsApp}:${String(minutosWhatsApp).padStart(2, "0")} ${periodoWhatsApp}`

const mensajeWhatsApp =
`¡Hola! Bienvenida a Studio Lashes Janeth

Nueva cita confirmada:

Nombre: ${nombre}
Servicio: ${servicio}${efecto ? `\nEfecto: ${efecto}` : ""}
Fecha: ${fecha}
Hora: ${horaWhatsApp}

¡Gracias por agendar con nosotros!`
    setPaso("finalizado")

    setTimeout(() => {
      window.open(
        `https://wa.me/529514963239?text=${encodeURIComponent(mensajeWhatsApp)}`,
        "_blank"
      )
    }, 1000)

  } catch (error) {
    console.error("Error al guardar la cita:", error)

    agregarMensaje(
      "asistente",
      "Ocurrió un problema al confirmar tu cita. Por favor intenta nuevamente."
    )

    setPaso("confirmar")
  }
}

const iniciarReagendar = () => {
  setNombre("")
  setTelefono("")
  setFecha("")
  setHora("")
  setHorariosDisponibles([])

  setMensajes([
    {
      tipo: "asistente",
      texto:
        "Vamos a reagendar tu cita 💖\n\nPor favor escribe el nombre completo con el que realizaste tu cita.",
    },
  ])

  setPaso("nombreReagendar")
}

const guardarNombreReagendar = () => {
  const nombreLimpio = nombre.trim()

  if (nombreLimpio === "") {
    agregarMensaje(
      "asistente",
      "Por favor escribe tu nombre completo 😊"
    )
    return
  }

  agregarMensaje("usuario", nombreLimpio)

  agregarMensaje(
    "asistente",
    "Ahora escribe el número de teléfono con el que realizaste tu cita 📱"
  )

  setPaso("telefonoReagendar")
}

const buscarCitaReagendar = async () => {
  if (telefono.length !== 10) {
    agregarMensaje(
      "asistente",
      "Por favor escribe un número de teléfono de 10 dígitos 📱"
    )
    return
  }

  try {
    const consulta = query(
      collection(db, "citas"),
      where("telefono", "==", telefono.trim())
    )

    const resultado = await getDocs(consulta)

    const citaEncontrada = resultado.docs.find((documento) => {
      const datos = documento.data()

      return (
        datos.nombre?.trim().toLowerCase() ===
        nombre.trim().toLowerCase()
      )
    })

    if (!citaEncontrada) {
      agregarMensaje(
        "asistente",
        "No encontré una cita con esos datos. Revisa tu nombre y teléfono e intenta nuevamente."
      )
      return
    }

    agregarMensaje("usuario", telefono)

const cita = citaEncontrada.data()


if (cita.estado === "modificada") {
  agregarMensaje(
    "asistente",
    "Esta cita ya fue reagendada una vez 💖 Para realizar otro cambio, comunícate directamente con Studio Lashes Janeth."
  )
  return
}

setCitaReagendar({
  id: citaEncontrada.id,
  ...cita,
})

setServicio(cita.servicio)
setEfecto(cita.efecto || "")
setFecha("")

agregarMensaje(
  "asistente",
  `Encontramos tu cita 🎉 💅
Servicio: ${cita.servicio}${cita.efecto ? `\n✨ Efecto: ${cita.efecto}` : ""}
📅 Fecha actual: ${cita.fecha}
⏰ Hora: ${cita.hora}

¿A qué fecha deseas cambiarla?`
)

setPaso("fechaReagendar")
  } catch (error) {
    console.error("Error al buscar la cita:", error)

    agregarMensaje(
      "asistente",
      "Ocurrió un problema al buscar tu cita. Intenta nuevamente."
    )
  }
}

const guardarFechaReagendar = async () => {
  if (!fecha) {
    agregarMensaje(
      "asistente",
      "Por favor selecciona una fecha 😊"
    )
    return
  }

  const [anio, mes, dia] = fecha.split("-").map(Number)
  const fechaSeleccionada = new Date(anio, mes - 1, dia)

  const hoy = new Date()
  hoy.setHours(0, 0, 0, 0)

  if (fechaSeleccionada < hoy) {
    agregarMensaje(
      "asistente",
      "La fecha seleccionada ya pasó. Por favor elige otra fecha 😊"
    )
    return
  }

  const diaSemana = fechaSeleccionada.getDay()

  if (diaSemana === 0 || diaSemana === 6) {
    agregarMensaje(
      "asistente",
      "No tenemos servicio los fines de semana 😊 Por favor elige una fecha de lunes a viernes."
    )
    return
  }

  try {
    const serviciosSnapshot = await getDocs(
      collection(db, "servicios")
    )

    const duraciones = {}

    serviciosSnapshot.forEach((documento) => {
      const datos = documento.data()

      if (datos.nombre) {
        duraciones[datos.nombre] =
          Number(datos.duracion) || 60
      }
    })

    const consultaCitas = query(
      collection(db, "citas"),
      where("fecha", "==", fecha)
    )

    const citasSnapshot = await getDocs(consultaCitas)

    const citasDelDia = citasSnapshot.docs
      .map((documento) => ({
        id: documento.id,
        ...documento.data(),
      }))
      .filter(
        (cita) =>
          cita.estado !== "cancelada" &&
          cita.id !== citaReagendar?.id
      )

    const duracionServicio =
      duraciones[citaReagendar?.servicio] || 60

    const horaAMinutos = (horaTexto) => {
      const [horas, minutos] =
        horaTexto.split(":").map(Number)

      return horas * 60 + minutos
    }

    const horariosBase = [
      "09:00",
      "10:00",
      "11:00",
      "12:00",
      "13:00",
      "14:00",
      "16:00",
      "17:00",
      "18:00",
      "19:00",
      "20:00",
      "21:00",
    ]

    const disponibles = horariosBase.filter((horario) => {
      const inicio = horaAMinutos(horario)
      const finNuevaCita = inicio + duracionServicio

      for (const cita of citasDelDia) {
        if (!cita.hora) continue

        const inicioCita = horaAMinutos(cita.hora)
        const duracionCita =
          duraciones[cita.servicio] || 60
        const finCita = inicioCita + duracionCita

        const seCruzan =
          inicio < finCita &&
          finNuevaCita > inicioCita

        if (seCruzan) {
          return false
        }
      }

      return true
    })

    setHorariosDisponibles(disponibles)

    agregarMensaje("usuario", fecha)

    if (disponibles.length === 0) {
      agregarMensaje(
        "asistente",
        "Lo siento 😔 No hay horarios disponibles para esta fecha. Por favor selecciona otro día."
      )
      return
    }

    agregarMensaje(
      "asistente",
      "Estos son los horarios disponibles para tu nueva cita 💖"
    )

    setPaso("horaReagendar")
  } catch (error) {
    console.error(
      "Error al consultar horarios para reagendar:",
      error
    )

    agregarMensaje(
      "asistente",
      "Ocurrió un problema al consultar los horarios. Intenta nuevamente."
    )
  }
}

const seleccionarHoraReagendar = (horaSeleccionada) => {
  setHora(horaSeleccionada)
  agregarMensaje("usuario", horaSeleccionada)

  const [horas, minutos] = horaSeleccionada.split(":").map(Number)
  const periodo = horas >= 12 ? "PM" : "AM"
  const hora12 = horas % 12 || 12

  const horaFormateada =
    `${hora12}:${String(minutos).padStart(2, "0")} ${periodo}`

  agregarMensaje(
    "asistente",
    `Resumen de tu nueva cita:

👤 ${nombre}
📱 ${telefono}
💅 ${citaReagendar?.servicio}${citaReagendar?.efecto ? ` ✨ Efecto: ${citaReagendar.efecto}` : ""}
📅 ${fecha}
⏰ ${horaFormateada}

¿Confirmas el cambio? 😊`
  )

  setPaso("confirmarReagendar")
}

const confirmarReagendar = async () => {
  if (!citaReagendar?.id) {
    agregarMensaje(
      "asistente",
      "No pude identificar la cita que deseas modificar."
    )
    return
  }

  try {
    setPaso("guardandoReagendar")

    await updateDoc(
      doc(db, "citas", citaReagendar.id),
      {
        fecha: fecha,
        hora: hora,
        estado: "modificada",
        fecha_modificacion: new Date().toISOString(),
      }
    )

    agregarMensaje(
      "asistente",
      "¡Tu cita ha sido reagendada correctamente! 💖✨"
    )

    const [horasWhatsApp, minutosWhatsApp] =
      hora.split(":").map(Number)

    const periodoWhatsApp =
      horasWhatsApp >= 12 ? "PM" : "AM"

    const hora12WhatsApp =
      horasWhatsApp % 12 || 12

    const horaWhatsApp =
      `${hora12WhatsApp}:${String(minutosWhatsApp).padStart(2, "0")} ${periodoWhatsApp}`

    const mensajeWhatsApp =
`¡Hola! Bienvenida a Studio Lashes Janeth

Cita reagendada:

Nombre: ${nombre}
Servicio: ${citaReagendar.servicio}${citaReagendar.efecto ? `\nEfecto: ${citaReagendar.efecto}` : ""}
Nueva fecha: ${fecha}
Nueva hora: ${horaWhatsApp}

¡Gracias!`

    setPaso("finalizado")

    setTimeout(() => {
      window.open(
        `https://wa.me/529514963239?text=${encodeURIComponent(mensajeWhatsApp)}`,
        "_blank"
      )
    }, 1000)

  } catch (error) {
    console.error("Error al reagendar la cita:", error)

    agregarMensaje(
      "asistente",
      "Ocurrió un problema al reagendar tu cita. Intenta nuevamente."
    )

    setPaso("confirmarReagendar")
  }
}

  const reiniciarChat = () => {
    setPaso("servicio")
    setServicio("")
    setEfecto("")
    setNombre("")
    setTelefono("")
    setMensajes([mensajeInicial])
  }

  const cerrarChat = () => {
    reiniciarChat()
    cerrar()
  }

  if (!abierto) return null

  return (
    <div className="chat-modal-react">

      <div className="chat-header-react">
        <span>💖 Studio Lashes Janeth</span>

        <div className="chat-header-acciones">

          <button
            type="button"
            className="btn-reagendar-react"
           onClick={iniciarReagendar}
          >
            Reagendar
          </button>

          <button
            type="button"
            className="cerrar-react"
            onClick={cerrarChat}
          >
            ✕
          </button>

        </div>
      </div>

      <div
        className="chat-body-react"
        ref={chatBodyRef}
      >
        {mensajes.map((mensaje, index) => (
          <div
            key={index}
            className={
              mensaje.tipo === "usuario"
                ? "mensaje-react usuario-react"
                : "mensaje-react"
            }
          >
            {mensaje.texto
              .split("\n")
              .map((linea, lineaIndex) => (
                <span key={lineaIndex}>
                  {linea}
                  {lineaIndex <
                    mensaje.texto.split("\n").length - 1 && (
                    <br />
                  )}
                </span>
              ))}
          </div>
        ))}
      </div>

      {paso === "servicio" && (
        <div className="opciones-react">

          <button
            type="button"
            onClick={() =>
              seleccionarServicio(
                "Extensiones de pestanas - Aplicacion nueva"
              )
            }
          >
            👁️ Extensiones — Aplicación nueva
          </button>

          <button
            type="button"
            onClick={() =>
              seleccionarServicio(
                "Extensiones de pestanas - Aplicacion nueva con Retiro"
              )
            }
          >
            👁️ Extensiones — Aplicación nueva + Retiro
          </button>

          <button
            type="button"
            onClick={() =>
              seleccionarServicio(
                "Extensiones de pestanas - Retoque"
              )
            }
          >
            👁️ Extensiones — Retoque
          </button>

          <button
            type="button"
            onClick={() =>
              seleccionarServicio(
                "Extensiones de pestanas - Retiro"
              )
            }
          >
            👁️ Extensiones — Retiro
          </button>

          <button
            type="button"
            onClick={() =>
              seleccionarServicio("Depilacion de cejas")
            }
          >
            ✨ Depilación de cejas
          </button>

          <button
            type="button"
            onClick={() =>
              seleccionarServicio("Laminado de cejas")
            }
          >
            ✨ Laminado de cejas
          </button>

          <button
            type="button"
            onClick={() =>
              seleccionarServicio(
                "Maquillaje profesional (incluye peinado)"
              )
            }
          >
            💄 Maquillaje profesional
          </button>

        </div>
      )}

      {paso === "efecto" && (
        <div className="opciones-react">

          <button
            type="button"
            onClick={() =>
              seleccionarEfecto("Clasicas")
            }
          >
            Clásicas
          </button>

          <button
            type="button"
            onClick={() =>
              seleccionarEfecto("Efecto Rimel")
            }
          >
            Efecto Rímel
          </button>

          <button
            type="button"
            onClick={() =>
              seleccionarEfecto("Hibridas")
            }
          >
            Híbridas
          </button>

          <button
            type="button"
            onClick={() =>
              seleccionarEfecto("Volumen ruso")
            }
          >
            Volumen ruso
          </button>

          <button
            type="button"
            onClick={() =>
              seleccionarEfecto("Volumen Hawaiano")
            }
          >
            Volumen Hawaiano
          </button>

          <button
            type="button"
            onClick={() =>
              seleccionarEfecto("Efecto color")
            }
          >
            Efecto color
          </button>

        </div>
      )}

      {paso === "nombre" && (
        <div className="entrada-datos-react">

          <input
            type="text"
            placeholder="Escribe tu nombre completo"
            value={nombre}
            onChange={(e) =>
              setNombre(e.target.value)
            }
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                guardarNombre()
              }
            }}
          />

          <button
            type="button"
           onClick={guardarNombre}
          >
            Continuar ➡️
          </button>

        </div>
      )}
      {paso === "nombreReagendar" && (
  <div className="entrada-datos-react">
    <input
      type="text"
      placeholder="Tu nombre completo"
      value={nombre}
      onChange={(e) => setNombre(e.target.value)}
    />

    <button
      type="button"
      onClick={guardarNombreReagendar}
    >
      Continuar ➡️
    </button>
  </div>
)}

      {paso === "telefono" && (
        <div className="entrada-datos-react">

          <input
            type="tel"
            inputMode="numeric"
            maxLength="10"
            placeholder="10 dígitos"
            value={telefono}
            onChange={(e) => {
              const soloNumeros =
                e.target.value.replace(/\D/g, "")

              setTelefono(soloNumeros)
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                guardarTelefono()
              }
            }}
          />

          <button
            type="button"
            onClick={guardarTelefono}
          >
            Continuar ➡️
          </button>

        </div>
      )}

{paso === "telefonoReagendar" && (
  <div className="entrada-datos-react">

    <input
      type="tel"
      inputMode="numeric"
      maxLength="10"
      placeholder="10 dígitos"
      value={telefono}
      onChange={(e) => {
        const soloNumeros =
          e.target.value.replace(/\D/g, "")

        setTelefono(soloNumeros)
      }}
    />

    <button
  type="button"
  onClick={buscarCitaReagendar}
>
  Buscar mi cita 🔍
</button>

  </div>
)}

{paso === "fechaReagendar" && (
  <div className="entrada-datos-react">

    <input
      type="date"
      value={fecha}
      onChange={(e) => setFecha(e.target.value)}
    />

    <button
      type="button"
       onClick={guardarFechaReagendar}
    >
      Continuar ➡️
    </button>

  </div>
)}


{paso === "horaReagendar" && (
  <div className="opciones-react">

    {horariosDisponibles.map((horario) => {
      const [horas, minutos] = horario.split(":").map(Number)
      const periodo = horas >= 12 ? "PM" : "AM"
      const hora12 = horas % 12 || 12

      return (
        <button
          key={horario}
          type="button"
          onClick={() => seleccionarHoraReagendar(horario)}
        >
          {hora12}:{String(minutos).padStart(2, "0")} {periodo}
        </button>
      )
    })}

  </div>
)}

{paso === "confirmarReagendar" && (
  <div className="opciones-react">
    <button
      type="button"
      onClick={confirmarReagendar}
    >
      Sí, confirmar cambio ✅
    </button>

    <button
      type="button"
      onClick={reiniciarChat}
    >
      Cancelar ❌
    </button>
  </div>
)}



{paso === "fecha" && (
  <div className="entrada-datos-react">

    <input
      type="date"
      value={fecha}
      onChange={(e) => setFecha(e.target.value)}
    />

    <button
      type="button"
      onClick={guardarFecha}
    >
      Continuar ➡️
    </button>

  </div>
)}
{paso === "hora" && (
  <div className="opciones-react">

    {horariosDisponibles.map((horario) => {
      const [horas, minutos] = horario.split(":").map(Number)

      const periodo = horas >= 12 ? "PM" : "AM"
      const hora12 = horas % 12 || 12

      return (
        <button
          key={horario}
          type="button"
          onClick={() => seleccionarHora(horario)}
        >
          {hora12}:{String(minutos).padStart(2, "0")} {periodo}
        </button>
      )
    })}
    

  </div>
)}
{paso === "confirmar" && (
  <div className="opciones-react">
    <button
      type="button"
      onClick={confirmarCita}
    >
      Sí, confirmar ✅
    </button>

    <button
      type="button"
      onClick={reiniciarChat}
    >
      Cancelar ❌
    </button>
  </div>
)}
    </div>
  )
}




export default AsistenteCitas