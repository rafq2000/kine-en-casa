// Formulario de /evaluacion-gratuita: opciones y validación compartidas por el navegador y /api/lead.
// Si cambias una opción aquí, cambia sola en el formulario, en la validación y en la planilla.

export const ZONAS = [
    "Las Condes",
    "Vitacura",
    "Lo Barnechea",
    "Providencia",
    "La Reina",
    "Peñalolén",
    "Ñuñoa",
    "Chicureo",
    "Santiago Centro",
    "Huechuraba (Pedro Fontova, El Carmen o Ciudad Empresarial)",
]
export const FUERA = "Otra comuna"

export const MOTIVOS = [
    "Movilidad, fuerza o equilibrio (adulto mayor)",
    "Volver a casa después de una hospitalización",
    "Después de una cirugía",
    "Lesión o fractura",
    "Rehabilitación neurológica",
    "Kinesiología respiratoria",
    "Otro motivo",
]
export const QUIEN = ["El paciente", "Un familiar", "Cuidador/a"]
export const ORDEN = ["Sí", "Todavía no", "No sé"]
export const CUANDO = ["Lo antes posible", "Este mes", "Solo cotizando"]
export const REEMBOLSO = ["Isapre", "Seguro complementario", "Pago particular", "No sé todavía"]

export type Lead = {
    nombre: string
    telefono: string // normalizado: 569XXXXXXXX
    zona: string
    motivo: string
    quien: string
    orden: string
    cuando: string
    reembolso: string
    anuncio: string // kNN o ""
}

/** Celular chileno: acepta «9 1234 5678», «+56 9 1234 5678», «56912345678». Devuelve 569XXXXXXXX o null. */
export function normalizarCelular(t: string): string | null {
    const d = t.replace(/\D/g, "").replace(/^56/, "")
    return /^9\d{8}$/.test(d) ? `56${d}` : null
}

/** Valida contra las opciones permitidas (nunca se guarda texto libre salvo el nombre). Devuelve el lead o un error. */
export function validarLead(x: Record<string, unknown>): Lead | string {
    const s = (k: string) => (typeof x[k] === "string" ? (x[k] as string).trim() : "")
    const nombre = s("nombre").replace(/\s+/g, " ").slice(0, 60)
    if (nombre.length < 2) return "nombre"
    const telefono = normalizarCelular(s("telefono"))
    if (!telefono) return "telefono"
    const campos: [keyof Lead, string[]][] = [
        ["zona", ZONAS],
        ["motivo", MOTIVOS],
        ["quien", QUIEN],
        ["orden", ORDEN],
        ["cuando", CUANDO],
        ["reembolso", REEMBOLSO],
    ]
    const lead = { nombre, telefono, anuncio: /^k\d{2}$/.test(s("anuncio")) ? s("anuncio") : "" } as Lead
    for (const [k, opciones] of campos) {
        if (!opciones.includes(s(k))) return k
        lead[k] = s(k)
    }
    return lead
}

/** Las respuestas en líneas, para WhatsApp y para el aviso interno. */
export function resumenLead(l: Lead): string {
    return [
        `• Comuna: ${l.zona}`,
        `• Motivo: ${l.motivo}`,
        `• Quién escribe: ${l.quien}`,
        `• Orden médica: ${l.orden}`,
        `• Cuándo partir: ${l.cuando}`,
        `• Reembolso: ${l.reembolso}`,
    ].join("\n")
}
