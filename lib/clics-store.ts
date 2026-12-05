// Registro anónimo de clics a WhatsApp y al teléfono desde kineum.cl, en el mismo Vercel Blob privado de los leads.
// Un archivo por clic: clics/<fecha ISO>-<azar>.json. Sin datos personales: página, botón, anuncio kNN y origen.
import { get, list, put } from "@vercel/blob"

export type Clic = {
    id: string
    fecha: string // hora de Chile, legible
    tipo: "whatsapp" | "telefono"
    pagina: string
    ubicacion: string
    anuncio: string // kNN o ""
    origen: string // dominio de referencia o utm_source, o "directo"
}

const OPC = { access: "private" as const }
const corto = (v: unknown, n: number) => (typeof v === "string" ? v.slice(0, n) : "")

/** Valida lo que manda el navegador; devuelve null si no sirve. */
export function validarClic(c: Record<string, unknown>): Omit<Clic, "id" | "fecha"> | null {
    const tipo = c.tipo === "telefono" ? "telefono" : c.tipo === "whatsapp" ? "whatsapp" : null
    const pagina = corto(c.pagina, 200)
    if (!tipo || !pagina.startsWith("/")) return null
    const anuncio = corto(c.anuncio, 3)
    return {
        tipo,
        pagina,
        ubicacion: corto(c.ubicacion, 40).replace(/[^\w\- áéíóúñ]/gi, "") || "contenido",
        anuncio: /^k\d{2}$/.test(anuncio) ? anuncio : "",
        origen: corto(c.origen, 80).replace(/[^\w.\-]/g, "") || "directo",
    }
}

export async function guardarClic(c: Omit<Clic, "id" | "fecha">): Promise<boolean> {
    if (!process.env.BLOB_READ_WRITE_TOKEN) return false
    const id = `${new Date().toISOString().replace(/[:.]/g, "-")}-${Math.random().toString(36).slice(2, 8)}`
    const fecha = new Date().toLocaleString("es-CL", { timeZone: "America/Santiago" })
    try {
        await put(`clics/${id}.json`, JSON.stringify({ ...c, id, fecha }), {
            ...OPC,
            contentType: "application/json",
            addRandomSuffix: false,
        })
        return true
    } catch {
        return false
    }
}

/** Los clics más recientes (máx. `n`). ponytail: un archivo por clic; con miles al mes, agrupar por día. */
export async function listarClics(n = 300): Promise<Clic[]> {
    const rutas: string[] = []
    let cursor: string | undefined
    do {
        const r = await list({ prefix: "clics/", cursor })
        rutas.push(...r.blobs.map((b) => b.pathname))
        cursor = r.hasMore ? r.cursor : undefined
    } while (cursor)
    const ultimas = rutas.sort().reverse().slice(0, n)
    const clics = await Promise.all(
        ultimas.map(async (p) => {
            try {
                const r = await get(p, { ...OPC, useCache: false })
                return r?.stream ? (JSON.parse(await new Response(r.stream).text()) as Clic) : null
            } catch {
                return null
            }
        }),
    )
    return clics.filter((x): x is Clic => !!x)
}
