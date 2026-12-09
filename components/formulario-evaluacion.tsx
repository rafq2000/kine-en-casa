"use client"

import { useState } from "react"
import Link from "next/link"
import { WHATSAPP } from "@/lib/contacto.mjs"
import { MessageCircle, MapPin, CheckCircle2, Loader2 } from "lucide-react"
import { ZONAS, FUERA, MOTIVOS, QUIEN, ORDEN, CUANDO, REEMBOLSO, normalizarCelular, resumenLead, type Lead } from "@/lib/lead"

// Formulario calificador de la landing de anuncios (/evaluacion-gratuita).
// Preguntas BANT adaptadas a kinesiología a domicilio (curso Agency Bylder, módulos 4 y 7):
//   Need = motivo y orden médica · Authority = quién coordina · Timing = cuándo partir · Budget = zona y reembolso.
// Al enviar va a /api/lead, que lo guarda en la planilla y le manda un WhatsApp automático al lead.
// Si eso no está configurado o falla, abre WhatsApp con el mensaje escrito (como antes): ningún lead se pierde.
// Fuera de cobertura NO cuenta como lead (es el «filtro» que el curso manda a Meta por CAPI).
// Las preguntas hablan del paciente en tercera persona: nunca se atribuye una condición a quien llena el formulario.

const CAMPO =
    "w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-600"

const CLAVE_ANUNCIO = "kineum_anuncio" // la guarda components/codigo-anuncio.tsx (utm_content=kNN)

declare global {
    interface Window {
        fbq?: (...args: unknown[]) => void
    }
}

type Respuestas = Record<"nombre" | "telefono" | "zona" | "motivo" | "quien" | "orden" | "cuando" | "reembolso", string>

const VACIO: Respuestas = { nombre: "", telefono: "", zona: "", motivo: "", quien: "", orden: "", cuando: "", reembolso: "" }

const mostrarCelular = (t: string) => `+56 9 ${t.slice(3, 7)} ${t.slice(7)}`

function Opciones({
    nombre,
    pregunta,
    opciones,
    valor,
    alCambiar,
}: {
    nombre: keyof Respuestas
    pregunta: string
    opciones: string[]
    valor: string
    alCambiar: (n: keyof Respuestas, v: string) => void
}) {
    return (
        <fieldset>
            <legend className="font-semibold text-slate-900 text-sm mb-2">{pregunta}</legend>
            <div className={`grid gap-2 ${opciones.length === 4 ? "grid-cols-2" : "grid-cols-3"}`}>
                {opciones.map((o) => (
                    <label
                        key={o}
                        className={`relative flex items-center justify-center text-center rounded-lg border px-2 py-2.5 cursor-pointer text-sm font-medium transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-amber-600 ${
                            valor === o
                                ? "border-amber-600 bg-amber-50 text-amber-900"
                                : "border-slate-300 bg-white text-slate-700 hover:border-slate-400"
                        }`}
                    >
                        <input
                            type="radio"
                            name={nombre}
                            value={o}
                            checked={valor === o}
                            onChange={() => alCambiar(nombre, o)}
                            required
                            className="absolute opacity-0 inset-0 cursor-pointer"
                        />
                        {o}
                    </label>
                ))}
            </div>
        </fieldset>
    )
}

export function FormularioEvaluacion() {
    const [r, setR] = useState<Respuestas>(VACIO)
    const [fuera, setFuera] = useState(false)
    const [consentimiento, setConsentimiento] = useState(false)
    const [estado, setEstado] = useState<"" | "enviando" | "error">("")
    const [listo, setListo] = useState<{ whatsapp: boolean; telefono: string; abrir: string } | null>(null)

    const cambiar = (n: keyof Respuestas, v: string) => {
        setR((prev) => ({ ...prev, [n]: v }))
        if (n === "zona") setFuera(v === FUERA)
        if (n === "telefono" && estado === "error") setEstado("")
    }

    const enviar = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (r.zona === FUERA) {
            setFuera(true)
            try {
                window.umami?.track("form_fuera_cobertura", { pagina: location.pathname })
            } catch {}
            return
        }
        const telefono = normalizarCelular(r.telefono)
        if (!telefono) {
            setEstado("error")
            return
        }

        let anuncio = ""
        try {
            const c = sessionStorage.getItem(CLAVE_ANUNCIO)
            if (c && /^k\d{2}$/.test(c)) anuncio = c
        } catch {}

        const lead: Lead = { ...r, nombre: r.nombre.trim(), telefono, anuncio }
        const abrir = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
            `${anuncio ? `${anuncio} · ` : ""}Hola, soy ${lead.nombre}. Quiero agendar la evaluación gratuita a domicilio.\n${resumenLead(lead)}`,
        )}`
        const empresa = String(new FormData(e.currentTarget).get("empresa") ?? "")

        setEstado("enviando")
        let res: { guardado?: boolean; whatsapp?: boolean } = {}
        try {
            const rr = await fetch("/api/lead", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...lead, consentimiento, empresa }),
            })
            if (rr.ok) res = await rr.json()
        } catch {}

        // Lead calificado: solo dentro de cobertura. Meta solo si el píxel está instalado.
        try {
            window.umami?.track("form_lead", { pagina: location.pathname, cuando: r.cuando, guardado: String(!!res.guardado) })
            window.fbq?.("track", "Lead", { content_name: "evaluacion-gratuita" })
        } catch {}

        if (!res.whatsapp) {
            // Sin WhatsApp automático: la persona nos escribe ella (ya quedó registrada en /leads si guardado=true)
            window.location.href = abrir
            return
        }
        setEstado("")
        setListo({ whatsapp: !!res.whatsapp, telefono, abrir })
    }

    if (listo) {
        return (
            <div className="text-center py-6" role="status">
                <CheckCircle2 className="h-14 w-14 text-emerald-700 mx-auto mb-4" />
                <h3 className="text-2xl font-serif font-bold text-slate-900 mb-3">¡Recibimos tu solicitud!</h3>
                {listo.whatsapp ? (
                    <p className="text-slate-700">
                        Te escribimos por WhatsApp al <strong>{mostrarCelular(listo.telefono)}</strong> para coordinar la
                        evaluación gratuita. Respóndenos ahí con la dirección y el horario que te acomoda.
                    </p>
                ) : (
                    <>
                        <p className="text-slate-700 mb-5">
                            Te contactaremos por WhatsApp al <strong>{mostrarCelular(listo.telefono)}</strong>. Si prefieres
                            adelantarte, escríbenos tú:
                        </p>
                        <a
                            href={listo.abrir}
                            data-cta="landing-exito"
                            className="inline-flex items-center gap-2 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white font-semibold px-6 py-3"
                        >
                            <MessageCircle className="h-5 w-5" />
                            Abrir WhatsApp
                        </a>
                    </>
                )}
            </div>
        )
    }

    return (
        <form onSubmit={enviar} className="space-y-5">
            <div>
                <label htmlFor="nombre" className="font-semibold text-slate-900 text-sm block mb-2">
                    ¿Cómo te llamas?
                </label>
                <input
                    id="nombre"
                    name="nombre"
                    required
                    maxLength={60}
                    autoComplete="name"
                    value={r.nombre}
                    onChange={(e) => cambiar("nombre", e.target.value)}
                    className={CAMPO}
                    placeholder="Tu nombre"
                />
            </div>

            <div>
                <label htmlFor="telefono" className="font-semibold text-slate-900 text-sm block mb-2">
                    Tu WhatsApp
                </label>
                <div className="flex">
                    <span className="inline-flex items-center rounded-l-lg border border-r-0 border-slate-300 bg-slate-100 px-3 text-slate-600">
                        +56
                    </span>
                    <input
                        id="telefono"
                        name="telefono"
                        type="tel"
                        inputMode="tel"
                        required
                        maxLength={16}
                        autoComplete="tel-national"
                        value={r.telefono}
                        onChange={(e) => cambiar("telefono", e.target.value)}
                        aria-invalid={estado === "error"}
                        aria-describedby={estado === "error" ? "telefono-error" : undefined}
                        className={`${CAMPO} rounded-l-none`}
                        placeholder="9 1234 5678"
                    />
                </div>
                {estado === "error" && (
                    <p id="telefono-error" className="mt-1 text-sm text-red-700">
                        Escribe un celular chileno de 9 dígitos que empiece con 9.
                    </p>
                )}
            </div>

            <fieldset className="space-y-2">
                <legend className="font-semibold text-slate-900 text-sm mb-2">¿En qué comuna es la atención?</legend>
                <select
                    required
                    value={r.zona}
                    onChange={(e) => cambiar("zona", e.target.value)}
                    className={CAMPO}
                    aria-label="Comuna de la atención"
                >
                    <option value="" disabled>
                        Elige la comuna
                    </option>
                    {ZONAS.map((z) => (
                        <option key={z}>{z}</option>
                    ))}
                    <option>{FUERA}</option>
                </select>
                {fuera && (
                    <p className="flex gap-2 rounded-xl bg-slate-100 border border-slate-300 px-4 py-3 text-sm text-slate-700">
                        <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-amber-700" />
                        <span>
                            Por ahora atendemos solo en las comunas de la lista. Si estás en otra,{" "}
                            <a
                                href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hola, quiero consultar si atienden a domicilio en mi comuna: ")}`}
                                className="underline font-semibold text-slate-900"
                                data-cta="landing-fuera-zona"
                            >
                                escríbenos directo
                            </a>{" "}
                            y te decimos si podemos llegar.
                        </span>
                    </p>
                )}
            </fieldset>

            {!fuera && (
                <>
                    <div>
                        <label htmlFor="motivo" className="font-semibold text-slate-900 text-sm block mb-2">
                            ¿Cuál es el motivo de la consulta?
                        </label>
                        <select
                            id="motivo"
                            required
                            value={r.motivo}
                            onChange={(e) => cambiar("motivo", e.target.value)}
                            className={CAMPO}
                        >
                            <option value="" disabled>
                                Elige el motivo
                            </option>
                            {MOTIVOS.map((m) => (
                                <option key={m}>{m}</option>
                            ))}
                        </select>
                    </div>
                    <Opciones nombre="quien" pregunta="¿Quién escribe?" opciones={QUIEN} valor={r.quien} alCambiar={cambiar} />
                    <Opciones nombre="orden" pregunta="¿Hay orden médica de kinesiología?" opciones={ORDEN} valor={r.orden} alCambiar={cambiar} />
                    <Opciones nombre="cuando" pregunta="¿Cuándo les gustaría empezar?" opciones={CUANDO} valor={r.cuando} alCambiar={cambiar} />
                    <Opciones nombre="reembolso" pregunta="¿Dónde pedirán el reembolso?" opciones={REEMBOLSO} valor={r.reembolso} alCambiar={cambiar} />

                    {/* Trampa para bots: invisible para personas */}
                    <input type="text" name="empresa" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

                    <label className="flex items-start gap-3 text-sm text-slate-700 cursor-pointer">
                        <input
                            type="checkbox"
                            required
                            checked={consentimiento}
                            onChange={(e) => setConsentimiento(e.target.checked)}
                            className="mt-0.5 h-4 w-4 shrink-0 accent-emerald-700"
                        />
                        <span>
                            Acepto que KINEUM guarde estos datos y me escriba por WhatsApp para coordinar la evaluación (
                            <Link href="/privacidad" className="underline" target="_blank">
                                privacidad
                            </Link>
                            ).
                        </span>
                    </label>

                    <button
                        type="submit"
                        disabled={estado === "enviando"}
                        className="w-full inline-flex items-center justify-center gap-3 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-base sm:text-lg px-5 py-4 whitespace-nowrap shadow-lg transition-colors disabled:opacity-70"
                    >
                        {estado === "enviando" ? <Loader2 className="h-6 w-6 animate-spin" /> : <MessageCircle className="h-6 w-6" />}
                        Pedir mi evaluación gratuita
                    </button>
                    <p className="text-xs text-slate-500 text-center">
                        Te escribimos por WhatsApp para coordinar. La evaluación es gratis, pero siempre necesitamos la orden médica de kinesiología.
                    </p>
                </>
            )}
        </form>
    )
}
