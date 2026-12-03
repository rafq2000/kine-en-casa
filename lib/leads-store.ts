// Registro de leads de /evaluacion-gratuita en Vercel Blob (almacén privado «kineum-leads», ver BLOB_READ_WRITE_TOKEN).
// Un archivo JSON por lead: leads/<fecha ISO>-<teléfono>.json. El estado se reescribe en el mismo archivo.
import { get, list, put } from "@vercel/blob"
import type { Lead } from "@/lib/lead"

export const ESTADOS = ["Nuevo", "Contactado", "Evaluación agendada", "Cliente", "No interesado"] as const
export type Estado = (typeof ESTADOS)[number]
export type LeadGuardado = Lead & { id: string; fecha: string; estado: Estado; nota: string }

const OPC = { access: "private" as const }

export async function guardarLead(l: Lead, fecha: string): Promise<boolean> {
    if (!process.env.BLOB_READ_WRITE_TOKEN) return false
    const id = `${new Date().toISOString().replace(/[:.]/g, "-")}-${l.telefono}`
    const fila: LeadGuardado = { ...l, id, fecha, estado: "Nuevo", nota: "" }
    try {
        await put(`leads/${id}.json`, JSON.stringify(fila), { ...OPC, contentType: "application/json", addRandomSuffix: false })
        return true
    } catch {
        return false
    }
}

async function leer(pathname: string): Promise<LeadGuardado | null> {
    const r = await get(pathname, { ...OPC, useCache: false })
    if (!r?.stream) return null
    return JSON.parse(await new Response(r.stream).text()) as LeadGuardado
}

/** Todos los leads, del más nuevo al más antiguo. ponytail: lee uno por uno; con miles, pasar a una base de datos. */
export async function listarLeads(): Promise<LeadGuardado[]> {
    const rutas: string[] = []
    let cursor: string | undefined
    do {
        const r = await list({ prefix: "leads/", cursor })
        rutas.push(...r.blobs.map((b) => b.pathname))
        cursor = r.hasMore ? r.cursor : undefined
    } while (cursor)
    const leads = await Promise.all(rutas.map(leer))
    return leads.filter((x): x is LeadGuardado => !!x).sort((a, b) => b.id.localeCompare(a.id))
}

export async function actualizarLead(id: string, estado: string, nota: string): Promise<void> {
    if (!/^[\w-]+$/.test(id) || !(ESTADOS as readonly string[]).includes(estado)) return
    const l = await leer(`leads/${id}.json`)
    if (!l) return
    const fila = { ...l, estado: estado as Estado, nota: nota.slice(0, 300) }
    await put(`leads/${id}.json`, JSON.stringify(fila), { ...OPC, contentType: "application/json", addRandomSuffix: false, allowOverwrite: true })
}
