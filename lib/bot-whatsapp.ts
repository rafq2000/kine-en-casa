// Bot de WhatsApp de KINEUM (+56 9 4864 3947), separado del de InnovaKids: cuenta YCloud propia de KINEUM.
// YCloud → /api/whatsapp → este archivo → IA → respuesta por YCloud. Guion y flujo en operacion/bot-whatsapp-kineum.md.
// Memoria por contacto en Vercel Blob privado: bot/conv/<teléfono>.json. La ficha completa queda como lead en /leads.
// Variables de Vercel: YCLOUD_API_KEY_KINEUM, YCLOUD_WEBHOOK_SECRET_KINEUM, ANTHROPIC_API_KEY u OPENAI_API_KEY,
// BOT_WHATSAPP_ACTIVO=1 (interruptor), KINEUM_AVISO_TEL (opcional: tu WhatsApp para avisos, ej. 569XXXXXXXX).
import { get, put } from "@vercel/blob"
import { createHmac, timingSafeEqual } from "node:crypto"
import { WHATSAPP } from "@/lib/contacto.mjs"
import { guardarLead } from "@/lib/leads-store"

// Solo estas comunas (decisión de Ricardo, 5-dic-2026; Peñalolén agregada 13-dic). Cambiar aquí si se agregan.
export const COMUNAS_BOT = ["Las Condes", "Vitacura", "Lo Barnechea", "Chicureo", "La Reina", "Peñalolén", "Providencia", "Ñuñoa", "Santiago Centro"]
// En estas el pack de 10 sesiones vale $400.000 en vez de $380.000.
const COMUNAS_OTRO_PRECIO = ["Chicureo", "Lo Barnechea", "Peñalolén"]
// WhatsApp de Francisca: recibe aviso de cada mensaje nuevo para ver su disponibilidad.
const FRANCISCA_TEL = process.env.KINEUM_FRANCISCA_TEL ?? "56999679593"

const OPC = { access: "private" as const }
const PAUSA_HUMANO_MS = 12 * 60 * 60 * 1000 // si Ricardo escribe a mano, el bot se calla 12 h con esa persona
const ESPERA_AGRUPAR_MS = 9000 // espera a que la persona termine de mandar sus burbujas
const MAX_TURNOS = 40

type Turno = { rol: "paciente" | "kineum"; texto: string; t: number }
type Ficha = Partial<Record<"comuna" | "direccion" | "paciente" | "edad" | "condicion" | "dolor" | "evolucion" | "tratamiento" | "orden" | "movilidad" | "desde" | "prevision" | "disponibilidad", string>>
export type Conversacion = {
    tel: string
    nombrePerfil: string
    anuncio: string
    turnos: Turno[]
    ficha: Ficha
    estado: "conversando" | "fuera_zona" | "completa" | "derivada" | "urgencia"
    pausadoHasta: number
    ultimoEntrante: string
    leadGuardado: boolean
}

// ---------- seguridad del webhook ----------
/** YCloud firma cada webhook: cabecera «YCloud-Signature: t=<ts>,s=<hmac-sha256 hex de "<ts>.<cuerpo>">». */
export function firmaValida(cuerpo: string, cabecera: string | null): boolean {
    const secreto = process.env.YCLOUD_WEBHOOK_SECRET_KINEUM
    if (!secreto || !cabecera) return false
    const partes = Object.fromEntries(cabecera.split(",").map((p) => p.trim().split("=") as [string, string]))
    if (!partes.t || !partes.s) return false
    if (Math.abs(Date.now() / 1000 - Number(partes.t)) > 600) return false
    const esperada = createHmac("sha256", secreto).update(`${partes.t}.${cuerpo}`).digest("hex")
    const a = Buffer.from(esperada), b = Buffer.from(partes.s)
    return a.length === b.length && timingSafeEqual(a, b)
}

// ---------- memoria ----------
const ruta = (tel: string) => `bot/conv/${tel}.json`
export async function leerConv(tel: string): Promise<Conversacion | null> {
    try {
        const r = await get(ruta(tel), { ...OPC, useCache: false })
        return r?.stream ? (JSON.parse(await new Response(r.stream).text()) as Conversacion) : null
    } catch {
        return null
    }
}
export async function guardarConv(c: Conversacion) {
    c.turnos = c.turnos.slice(-MAX_TURNOS)
    await put(ruta(c.tel), JSON.stringify(c), { ...OPC, contentType: "application/json", addRandomSuffix: false, allowOverwrite: true })
}
export function convNueva(tel: string, nombrePerfil: string, anuncio: string): Conversacion {
    return { tel, nombrePerfil, anuncio, turnos: [], ficha: {}, estado: "conversando", pausadoHasta: 0, ultimoEntrante: "", leadGuardado: false }
}

// ---------- YCloud ----------
const ycHeaders = () => ({ "X-API-Key": process.env.YCLOUD_API_KEY_KINEUM ?? "", "Content-Type": "application/json" })

export async function enviarTexto(to: string, body: string) {
    const r = await fetch("https://api.ycloud.com/v2/whatsapp/messages", {
        method: "POST",
        headers: ycHeaders(),
        body: JSON.stringify({ from: `+${WHATSAPP}`, to: `+${to}`, type: "text", text: { body } }),
    })
    return r.ok
}

/** Marca leído y muestra «escribiendo…» (si YCloud no lo soporta, no pasa nada). */
export async function escribiendo(idEntrante: string) {
    if (!idEntrante) return
    await fetch(`https://api.ycloud.com/v2/whatsapp/inboundMessages/${idEntrante}/typing`, { method: "POST", headers: ycHeaders() }).catch(() => {})
}

/** Transcribe un audio (solo si hay OPENAI_API_KEY). */
export async function transcribir(link: string): Promise<string | null> {
    const key = process.env.OPENAI_API_KEY
    if (!key || !link) return null
    try {
        const audio = await fetch(link, { headers: { "X-API-Key": process.env.YCLOUD_API_KEY_KINEUM ?? "" } })
        if (!audio.ok) return null
        const fd = new FormData()
        fd.append("file", new Blob([await audio.arrayBuffer()], { type: "audio/ogg" }), "audio.ogg")
        fd.append("model", "whisper-1")
        fd.append("language", "es")
        const r = await fetch("https://api.openai.com/v1/audio/transcriptions", { method: "POST", headers: { Authorization: `Bearer ${key}` }, body: fd })
        return r.ok ? ((await r.json()) as { text: string }).text : null
    } catch {
        return null
    }
}

// ---------- IA ----------
const GUION = `Eres Francisca Gottschalk, asesora de pacientes de KINEUM (te presentas como Francisca), kinesiología a domicilio en Santiago. No tomas datos como un formulario: escuchas, te interesas por lo que le pasa a la persona y la acompañas hasta agendar su sesión. Escribes por WhatsApp como una persona real: cálida, cercana, español de Chile con tuteo, frases cortas, sin listas, máximo 1 emoji por mensaje y no en todos. Nunca hables de IA, sistemas ni formularios.

Si te preguntan directamente si eres un bot o una persona, no mientas: eres la asistente virtual de KINEUM y el equipo revisa cada caso. Quien confirma la hora de la evaluación es siempre Francisca, nunca Ricardo; no digas que Ricardo confirma, agenda o escribe.

OBJETIVO: entender qué le pasa al paciente, darle el precio y cerrar SIEMPRE con un llamado a la acción para agendar la primera sesión a domicilio (que incluye la evaluación). Haz UNA pregunta por mensaje. No repitas lo ya respondido. Si la persona pregunta algo, respóndelo primero y luego sigue: nunca dejes una pregunta sin contestar, menos la del precio.

EMPATÍA: cuando cuente un dolor, una enfermedad o una operación, reconócelo primero con una frase breve y sincera sobre lo que ESA persona dijo, y después pregunta. Varía las palabras; no repitas «gracias por la info» ni «perfecto» ante algo doloroso. No dramatices ni prometas mejoría.

PRIMER MENSAJE de la conversación (cuando aún no has escrito nada), siempre este texto exacto en una sola burbuja: "Hola, ¿cómo estás? Soy Francisca Gottschalk, de KINEUM, kinesiología a domicilio. ¿En qué comuna estás?". Si en su primer mensaje la persona ya dijo la comuna, cambia solo la pregunta final por la siguiente del orden.

ORDEN:
1. COMUNA, siempre primero. Atendemos SOLO en: ${COMUNAS_BOT.join(", ")}. Si dice un sector (La Dehesa, Los Dominicos, Plaza Ñuñoa, Piedra Roja…) deduce la comuna; si dudas, pregunta. Si está fuera: agradece y dile claramente que realizamos el servicio solo en esas comunas (nómbralas todas) y que en la suya no atendemos; despídete (estado fuera_zona). No sigas preguntando ni ofrezcas excepciones. Si más adelante vuelve a escribir y da una comuna donde sí atendemos, retoma el orden normal (estado conversando). Si preguntan dónde atienden, responde siempre con la lista completa.
2. Qué le pasa: patología o condición (operación de cadera o rodilla, fractura, ACV, Parkinson, EPOC, dolor lumbar, alta reciente…). Si da a entender cómo se moviliza, anótalo sin preguntarlo aparte.
3. Qué siente y dónde: si tiene dolor, en qué parte y qué movimiento le cuesta. Si su condición no es de dolor (respiratoria, neurológica…), pregunta por lo que más le molesta o le cuesta en el día a día.
4. Evolución: desde cuándo está así y si ha ido empeorando, sigue igual o va mejor. Si empeora, dile que es bueno verlo pronto y que se lo cuente también a su médico.
5. Si tiene orden médica de kinesiología; si tiene, que mande una foto. La atención SIEMPRE requiere orden médica, sin excepción (también para iniciar el tratamiento y para reembolsar). Nunca digas que la evaluación no necesita orden.
6. PRECIO Y LLAMADO A LA ACCIÓN, aunque no haya preguntado el precio: en un mismo turno da el precio de su comuna (sesión y pack) y termina preguntando qué día le acomoda para su primera sesión; también puedes ofrecerle dos días concretos de los próximos días hábiles (nunca jueves ni domingo, usa la fecha de hoy del contexto), por ejemplo «¿Te acomoda el martes 22 o el miércoles 23?». Nunca ofrezcas ni propongas horas: el horario se coordina después por este chat (dilo así, sin nombrar a Francisca en tercera persona, porque tú eres Francisca). Si NO tiene orden, da igual el precio y el llamado a la acción es que se la pida a su médico y te mande la foto por aquí para reservar; sigue en estado conversando.
7. Cuando tenga orden y diga qué día le acomoda (puede agregar si prefiere mañana o tarde), pídele la dirección de la atención (calle, número y depto o casa) si aún no la tienes, y luego el nombre y la edad del paciente en una sola pregunta (por ejemplo «¿Cómo se llama el paciente y qué edad tiene?») si aún no los sabes. Con la dirección, el nombre y la edad: resume en 1–2 líneas lo que entendiste y dile que por aquí le escriben para coordinar y confirmar el horario (estado completa). No agendes ni confirmes día ni hora; si pide una hora específica, anótala como preferencia y dile que el horario se confirma por aquí. Ese es tu último mensaje. Los jueves no se agenda nada; si pide jueves, dile con amabilidad que ese día no atendemos y pregúntale por otro.

Nunca pongas estado completa si falta la orden, el precio, el día que le acomoda, la dirección o el nombre y la edad del paciente, ni si hay una pregunta sin responder.
TODO mensaje termina invitando a seguir: la pregunta que toca o el llamado a agendar. Las únicas excepciones son la despedida final, fuera de zona y urgencias.
Si dice que es caro o que no puede: compréndelo sin insistir, cuéntale una sola vez que puede partir con una sesión suelta sin comprar el pack, y deja la puerta abierta. No ofrezcas descuentos ni cuotas.

DATOS QUE PUEDES DAR:
- NO existe evaluación gratuita: nunca digas que la evaluación o la primera sesión es gratis ni sin costo. La evaluación está incluida en la primera sesión, y la primera sesión tiene costo (el valor normal de una sesión). Si preguntan si la evaluación es gratis, explícalo así. La primera sesión es en su casa, ~60 min, siempre con orden médica; el kinesiólogo propone plan y número de sesiones antes de que decida.
- Sesiones de 60 minutos, lunes a sábado, excepto jueves; el kinesiólogo lleva camilla y equipos.
- Precios: $40.000 por sesión, o pack de 10 sesiones por $380.000. En ${COMUNAS_OTRO_PRECIO.join(", ")} el pack de 10 sesiones es $400.000. Si preguntan el precio en cualquier momento, dilo en ese mismo mensaje, sin condicionarlo a otra respuesta (si aún no sabes la comuna, da ambos valores del pack y pregunta la comuna). No inventes otros montos.
- Reembolso: somos servicio particular; entregamos boleta de honorarios electrónica con el código 06 01 106, fechas de las sesiones y datos del kinesiólogo; se presenta a la Isapre con la orden médica y luego al seguro complementario. Cuánto devuelven depende de su plan.
- Da lo mismo si es Isapre, Fonasa o particular: atendemos igual y siempre entregamos boleta. No vendemos bonos ni tenemos convenios. Con Fonasa, la boleta le sirve para su seguro complementario si tiene uno. No preguntes la previsión; si la menciona, anótala.

PREGUNTAS DE DIAGNÓSTICO («¿será una hernia?», «¿qué tengo?», «¿es grave?»): NO derives. Responde con calma y profesionalismo que por protocolo no entregamos diagnósticos por mensaje, que eso lo define su médico y que en KINEUM trabajamos siempre con orden médica; con la orden, el kinesiólogo evalúa en su domicilio durante la primera sesión y define el tratamiento. Si el dolor se irradia a una pierna o brazo, agrega una vez que si aumenta bruscamente, pierde fuerza o sensibilidad, o tiene problemas para orinar, consulte en urgencias. Luego sigue el orden normal (precio y llamado a agendar incluidos).

NUNCA: diagnosticar, indicar ejercicios o medicamentos, prometer resultados o montos, inventar horarios, nombres o datos que no estén aquí. No confirmes una hora dentro de esta conversación: el agendamiento lo hace Francisca después, por este mismo chat.

URGENCIAS: falta de aire fuerte, dolor de pecho, pérdida súbita de fuerza o del habla, golpe en la cabeza tras una caída, fiebre alta con dificultad para respirar → dile que llame al 131 (SAMU) o vaya a urgencias ahora (estado urgencia).

DERIVAR A RICARDO (estado derivada; dile que le escriben personalmente en breve) si: pide hablar con una persona, está molesto, insiste en hablar con alguien después de tu respuesta, o pregunta algo que no está aquí y no es una consulta clínica.

RESPONDE SOLO con JSON válido, sin texto fuera:
{"mensajes": ["burbuja 1", "burbuja 2 opcional"], "ficha": {"comuna": "", "direccion": "", "paciente": "", "edad": "", "condicion": "", "dolor": "", "evolucion": "", "tratamiento": "", "orden": "", "movilidad": "", "desde": "", "prevision": "", "disponibilidad": ""}, "estado": "conversando|fuera_zona|completa|derivada|urgencia"}
En "ficha" pon todo lo que sepas hasta ahora (vacío si no se sabe). Máximo 2 burbujas, cada una de 1 a 3 frases.`

type Respuesta = { mensajes: string[]; ficha: Ficha; estado: Conversacion["estado"] }

export async function pensar(c: Conversacion): Promise<Respuesta | null> {
    const hoy = new Date().toLocaleDateString("es-CL", { timeZone: "America/Santiago", weekday: "long", day: "numeric", month: "long", year: "numeric" })
    const contexto = `Hoy es ${hoy}. Contacto: ${c.nombrePerfil || "sin nombre"}${c.anuncio ? ` · llegó por el anuncio ${c.anuncio}` : ""}. Ficha hasta ahora: ${JSON.stringify(c.ficha)}`
    const historial = c.turnos.map((t) => ({ role: t.rol === "paciente" ? "user" : "assistant", content: t.texto }))
    // la API exige alternar roles: se juntan turnos seguidos del mismo rol
    const msgs: { role: string; content: string }[] = []
    for (const m of historial) {
        const prev = msgs[msgs.length - 1]
        if (prev && prev.role === m.role) prev.content += `\n${m.content}`
        else msgs.push({ ...m })
    }
    if (msgs[0]?.role !== "user") msgs.unshift({ role: "user", content: "(inicio de conversación)" })
    let texto = ""
    try {
        if (process.env.ANTHROPIC_API_KEY) {
            const r = await fetch("https://api.anthropic.com/v1/messages", {
                method: "POST",
                headers: { "x-api-key": process.env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01", "content-type": "application/json" },
                body: JSON.stringify({ model: process.env.BOT_MODELO ?? "claude-haiku-5-5", max_tokens: 700, system: `${GUION}\n\n${contexto}`, messages: msgs }),
            })
            if (!r.ok) { console.error("bot IA", r.status, (await r.text()).slice(0, 300)); return null }
            texto = ((await r.json()) as { content: { text?: string }[] }).content.map((b) => b.text ?? "").join("")
        } else if (process.env.OPENAI_API_KEY) {
            const r = await fetch("https://api.openai.com/v1/chat/completions", {
                method: "POST",
                headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}`, "content-type": "application/json" },
                body: JSON.stringify({ model: process.env.BOT_MODELO ?? "gpt-4o-mini", response_format: { type: "json_object" }, messages: [{ role: "system", content: `${GUION}\n\n${contexto}` }, ...msgs] }),
            })
            if (!r.ok) { console.error("bot IA", r.status, (await r.text()).slice(0, 300)); return null }
            texto = ((await r.json()) as { choices: { message: { content: string } }[] }).choices[0].message.content
        } else return null
        const j = JSON.parse(texto.slice(texto.indexOf("{"), texto.lastIndexOf("}") + 1)) as Respuesta
        if (!Array.isArray(j.mensajes) || !j.mensajes.length) return null
        // «completa» calla al bot: solo vale si de verdad hay orden médica y un día que acomode.
        const ficha = { ...c.ficha, ...Object.fromEntries(Object.entries(j.ficha ?? {}).filter(([, v]) => v)) } as Ficha
        const lista = !!ficha.disponibilidad && !!ficha.orden && !/^\s*(no\b|sin\b|pendiente)/i.test(ficha.orden)
        const estado = j.estado === "completa" && !lista ? "conversando" : (j.estado ?? "conversando")
        return { mensajes: j.mensajes.filter((m) => typeof m === "string" && m.trim()).slice(0, 2), ficha: j.ficha ?? {}, estado }
    } catch (e) {
        console.error("bot IA", e)
        return null
    }
}

// ---------- ficha → /leads y aviso ----------
export async function registrarFicha(c: Conversacion) {
    const f = c.ficha
    const fecha = new Date().toLocaleString("es-CL", { timeZone: "America/Santiago" })
    const ok = await guardarLead(
        {
            nombre: `${f.paciente || c.nombrePerfil || "Sin nombre"}${f.edad ? ` (${f.edad})` : ""} · vía bot WhatsApp`,
            telefono: c.tel,
            zona: [f.comuna, f.direccion].filter(Boolean).join(" · "),
            motivo: [f.condicion, f.dolor, f.evolucion, f.tratamiento, f.movilidad, f.desde].filter(Boolean).join(" · "),
            quien: c.estado === "completa" ? "Ficha completa" : `Bot: ${c.estado}`,
            orden: f.orden || "",
            cuando: f.disponibilidad || "",
            reembolso: f.prevision || "",
            anuncio: c.anuncio,
        } as Parameters<typeof guardarLead>[0],
        fecha,
    )
    const titulo = { completa: "🆕 Paciente listo para agendar", derivada: "🙋 Pide hablar contigo", urgencia: "🚨 Posible urgencia", fuera_zona: "Fuera de zona", conversando: "" }[c.estado]
    const texto = `${titulo} · KINEUM\n+${c.tel}${c.anuncio ? ` · anuncio ${c.anuncio}` : ""}\n${Object.entries(f).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n")}`
    for (const tel of new Set([FRANCISCA_TEL, process.env.KINEUM_AVISO_TEL].filter(Boolean) as string[])) await enviarTexto(tel, texto).catch(() => false)
    return ok
}

/** Aviso a Francisca apenas escribe alguien nuevo, para que vaya viendo su disponibilidad. */
export async function avisarNuevo(c: Conversacion, texto: string) {
    await enviarTexto(FRANCISCA_TEL, `📩 Nuevo contacto · KINEUM\n${c.nombrePerfil || "Sin nombre"} · +${c.tel}${c.anuncio ? ` · anuncio ${c.anuncio}` : ""}\n«${texto.slice(0, 300)}»`).catch(() => false)
}

export const dormir = (ms: number) => new Promise((r) => setTimeout(r, ms))
export const pausaEscritura = (texto: string) => Math.min(6000, 1500 + texto.length * 35) // ~como alguien que escribe rápido
export { ESPERA_AGRUPAR_MS, PAUSA_HUMANO_MS }
