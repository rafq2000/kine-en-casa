import { guardarClic, validarClic } from "@/lib/clics-store"

// Recibe el aviso anónimo de un clic a WhatsApp o al teléfono (components/medicion-leads.tsx, con sendBeacon)
// y lo guarda en Vercel Blob. Se ve en /leads. Siempre responde 204: el clic del visitante no depende de esto.
export const runtime = "nodejs"

export async function POST(req: Request) {
    try {
        const c = validarClic(JSON.parse(await req.text()))
        if (c) await guardarClic(c)
    } catch {
        // cuerpo inválido: se ignora
    }
    return new Response(null, { status: 204 })
}
