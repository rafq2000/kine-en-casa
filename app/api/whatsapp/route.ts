// Webhook de YCloud para el WhatsApp de KINEUM. Responde 200 al tiro y conversa después (after), como una persona:
// espera a que el paciente termine de escribir, muestra «escribiendo…» y manda burbujas cortas con pausas.
// El bot no contesta mientras no exista BOT_WHATSAPP_ACTIVO=1 en Vercel; el aviso a Francisca de cada contacto nuevo va siempre. Detalle en operacion/bot-whatsapp-kineum.md.
import { after } from "next/server"
import { WHATSAPP } from "@/lib/contacto.mjs"
import {
    ESPERA_AGRUPAR_MS, PAUSA_HUMANO_MS, avisarNuevo, convNueva, dormir, enviarTexto, escribiendo, firmaValida,
    guardarConv, leerConv, pausaEscritura, pensar, registrarFicha, transcribir,
} from "@/lib/bot-whatsapp"

export const runtime = "nodejs"
export const maxDuration = 60

const soloDigitos = (v: unknown) => (typeof v === "string" ? v.replace(/\D/g, "") : "")
type Mensaje = Record<string, any> // eslint-disable-line @typescript-eslint/no-explicit-any

export async function POST(req: Request) {
    const cuerpo = await req.text()
    if (!firmaValida(cuerpo, req.headers.get("ycloud-signature"))) return new Response("firma", { status: 401 })

    let ev: Mensaje
    try {
        ev = JSON.parse(cuerpo)
    } catch {
        return new Response(null, { status: 200 })
    }
    const tipo = String(ev.type ?? "")

    // Ricardo escribió a mano desde la app WhatsApp Business (coexistencia) → el bot se calla con esa persona.
    if (tipo.includes("echo")) {
        const m: Mensaje = ev.whatsappMessage ?? ev.whatsappSmbMessageEcho ?? ev.whatsappSmbMessageEchoes ?? {}
        const tel = soloDigitos(m.to)
        if (tel && tel !== WHATSAPP) {
            after(async () => {
                const c = (await leerConv(tel)) ?? convNueva(tel, "", "")
                c.pausadoHasta = Date.now() + PAUSA_HUMANO_MS
                if (m.text?.body) c.turnos.push({ rol: "kineum", texto: m.text.body, t: Date.now() })
                await guardarConv(c)
            })
        }
        return new Response(null, { status: 200 })
    }

    if (tipo !== "whatsapp.inbound_message.received") return new Response(null, { status: 200 })
    const m: Mensaje = ev.whatsappInboundMessage ?? {}
    const tel = soloDigitos(m.from)
    if (!tel || soloDigitos(m.to) !== WHATSAPP) return new Response(null, { status: 200 })

    after(async () => {
        let texto = ""
        if (m.type === "text") texto = m.text?.body ?? ""
        else if (m.type === "audio" || m.type === "voice") texto = (await transcribir(m.audio?.link ?? m.voice?.link)) ?? "[mandó un audio que no se pudo escuchar: pídele con cariño que lo escriba]"
        else if (m.type === "image" || m.type === "document") texto = `[mandó ${m.type === "image" ? "una foto" : "un documento"}${m.image?.caption ? `: ${m.image.caption}` : ""}; si se estaba hablando de la orden médica, asúmelo como la orden]`
        else if (m.type === "button" || m.type === "interactive") texto = m.button?.text ?? m.interactive?.button_reply?.title ?? ""
        else if (m.type === "location") texto = `[mandó su ubicación: ${m.location?.address ?? m.location?.name ?? `${m.location?.latitude},${m.location?.longitude}`}]`
        if (!texto) return

        const anuncio = texto.match(/\((k\d{2})\)/)?.[1] ?? ""
        const previa = await leerConv(tel)
        const c = previa ?? convNueva(tel, m.customerProfile?.name ?? "", anuncio)
        if (!c.anuncio && anuncio) c.anuncio = anuncio
        c.turnos.push({ rol: "paciente", texto, t: Date.now() })
        c.ultimoEntrante = m.id ?? String(Date.now())
        await guardarConv(c)
        if (!previa) await avisarNuevo(c, texto) // el aviso a Francisca va aunque el bot esté apagado
        if (process.env.BOT_WHATSAPP_ACTIVO?.trim() !== "1") return

        // Cerrada la conversación (ficha completa, derivada o urgencia) el bot no vuelve a hablar: sigue Francisca. Fuera de zona sí responde, por si cambia de comuna.
        if (Date.now() < c.pausadoHasta || ["completa", "derivada", "urgencia"].includes(c.estado)) return

        // Agrupa burbujas: si llegó otro mensaje durante la espera, responde esa otra ejecución.
        await dormir(ESPERA_AGRUPAR_MS)
        const actual = await leerConv(tel)
        if (!actual || actual.ultimoEntrante !== c.ultimoEntrante || Date.now() < actual.pausadoHasta) return

        await escribiendo(m.id)
        const r = await pensar(actual)
        if (!r) return // sin IA no se inventa nada: el mensaje queda para Ricardo en la app

        const antes = actual.estado
        actual.ficha = { ...actual.ficha, ...Object.fromEntries(Object.entries(r.ficha).filter(([, v]) => v)) }
        actual.estado = r.estado
        for (const [i, burbuja] of r.mensajes.entries()) {
            if (i > 0) await escribiendo(m.id) // «escribiendo…» otra vez antes de la segunda burbuja
            await dormir(pausaEscritura(burbuja))
            const ultimo = await leerConv(tel)
            if (ultimo && Date.now() < ultimo.pausadoHasta) return // Ricardo tomó la conversación
            if (await enviarTexto(tel, burbuja)) actual.turnos.push({ rol: "kineum", texto: burbuja, t: Date.now() })
        }
        if (actual.estado !== antes && actual.estado !== "conversando" && !actual.leadGuardado) {
            actual.leadGuardado = await registrarFicha(actual)
        }
        await guardarConv(actual)
    })

    return new Response(null, { status: 200 })
}
