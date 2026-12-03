import { validarLead, type Lead } from "@/lib/lead"

// Recibe el formulario de /evaluacion-gratuita:
//   1. lo guarda como fila en la planilla de Google (Apps Script, ver scripts/leads-sheet.gs)
//   2. manda un WhatsApp automático al lead desde el número de KINEUM (YCloud, plantilla aprobada por Meta)
// Variables en Vercel (sin ellas ese paso se salta y el formulario abre WhatsApp como antes, sin perder el lead):
//   LEADS_SHEET_URL, LEADS_SHEET_SECRET          → planilla
//   YCLOUD_API_KEY, KINEUM_WSP_FROM, KINEUM_WSP_PLANTILLA → WhatsApp (+56999679593 conectado a YCloud)

export const runtime = "nodejs"

async function guardar(l: Lead, fecha: string): Promise<boolean> {
    const url = process.env.LEADS_SHEET_URL
    if (!url) return false
    try {
        const r = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ secreto: process.env.LEADS_SHEET_SECRET, fecha, ...l }),
            redirect: "follow", // Apps Script responde con un 302 a googleusercontent
            signal: AbortSignal.timeout(8000),
        })
        return r.ok && (await r.text()).includes("ok")
    } catch {
        return false
    }
}

async function whatsapp(l: Lead): Promise<boolean> {
    const key = process.env.YCLOUD_API_KEY
    const from = process.env.KINEUM_WSP_FROM
    const plantilla = process.env.KINEUM_WSP_PLANTILLA
    if (!key || !from || !plantilla) return false
    // El lead nunca nos ha escrito: fuera de la ventana de 24 h solo sale una plantilla aprobada.
    // Los parámetros no pueden llevar saltos de línea (regla de Meta), por eso van sueltos y no el resumen.
    const texto = (t: string) => ({ type: "text", text: t })
    try {
        const r = await fetch("https://api.ycloud.com/v2/whatsapp/messages", {
            method: "POST",
            headers: { "X-API-Key": key, "Content-Type": "application/json" },
            body: JSON.stringify({
                from,
                to: `+${l.telefono}`,
                type: "template",
                template: {
                    name: plantilla,
                    language: { code: "es" },
                    components: [{ type: "body", parameters: [texto(l.nombre.split(" ")[0]), texto(l.zona), texto(l.motivo)] }],
                },
            }),
            signal: AbortSignal.timeout(8000),
        })
        // ponytail: «accepted» no es «entregado»; el estado final se ve en YCloud. Webhook de estados si hace falta.
        return r.ok
    } catch {
        return false
    }
}

export async function POST(req: Request) {
    let cuerpo: Record<string, unknown>
    try {
        cuerpo = await req.json()
    } catch {
        return Response.json({ error: "json" }, { status: 400 })
    }
    if (cuerpo.empresa) return Response.json({ guardado: true, whatsapp: false }) // trampa para bots: campo oculto
    if (cuerpo.consentimiento !== true) return Response.json({ error: "consentimiento" }, { status: 400 })

    const lead = validarLead(cuerpo)
    if (typeof lead === "string") return Response.json({ error: lead }, { status: 400 })

    const fecha = new Date().toLocaleString("es-CL", { timeZone: "America/Santiago" })
    const [guardado, enviado] = await Promise.all([guardar(lead, fecha), whatsapp(lead)])
    return Response.json({ guardado, whatsapp: enviado })
}
