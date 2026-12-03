// Registro privado de leads del formulario /evaluacion-gratuita (protegido por middleware.ts).
import type { Metadata } from "next"
import { revalidatePath } from "next/cache"
import { ESTADOS, actualizarLead, listarLeads } from "@/lib/leads-store"

export const dynamic = "force-dynamic"
export const metadata: Metadata = { title: "Leads | KINEUM", robots: { index: false, follow: false } }

async function guardar(form: FormData) {
    "use server"
    await actualizarLead(String(form.get("id")), String(form.get("estado")), String(form.get("nota") ?? ""))
    revalidatePath("/leads")
}

const COLOR: Record<string, string> = {
    Nuevo: "bg-amber-100 text-amber-900",
    Contactado: "bg-sky-100 text-sky-900",
    "Evaluación agendada": "bg-violet-100 text-violet-900",
    Cliente: "bg-emerald-100 text-emerald-900",
    "No interesado": "bg-slate-200 text-slate-700",
}

export default async function Page() {
    const leads = await listarLeads()
    const cuenta = (e: string) => leads.filter((l) => l.estado === e).length

    return (
        <main className="max-w-5xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-serif font-bold text-slate-900 mb-2">Leads KINEUM</h1>
            <p className="text-slate-600 mb-6">
                {leads.length} en total · {ESTADOS.map((e) => `${e}: ${cuenta(e)}`).join(" · ")}
            </p>

            {leads.length === 0 && <p className="text-slate-600">Todavía no llegan solicitudes desde /evaluacion-gratuita.</p>}

            <ul className="space-y-4">
                {leads.map((l) => {
                    const saludo = `Hola ${l.nombre.split(" ")[0]}, te escribo de KINEUM por la evaluación kinesiológica gratuita que pediste en kineum.cl.`
                    return (
                        <li key={l.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                                <div>
                                    <span className="font-semibold text-slate-900">{l.nombre}</span>
                                    <span className="text-slate-500 text-sm"> · +{l.telefono} · {l.fecha}</span>
                                    {l.anuncio && <span className="text-slate-500 text-sm"> · anuncio {l.anuncio}</span>}
                                </div>
                                <span className={`text-xs font-semibold rounded-full px-3 py-1 ${COLOR[l.estado] ?? ""}`}>{l.estado}</span>
                            </div>
                            <p className="text-sm text-slate-700 mb-3">
                                {l.zona} · {l.motivo} · escribe: {l.quien} · orden médica: {l.orden} · {l.cuando} · {l.reembolso}
                            </p>
                            <div className="flex flex-wrap items-end gap-2">
                                <a
                                    href={`https://wa.me/${l.telefono}?text=${encodeURIComponent(saludo)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold px-4 py-2"
                                >
                                    Escribir por WhatsApp
                                </a>
                                <form action={guardar} className="flex flex-wrap items-end gap-2">
                                    <input type="hidden" name="id" value={l.id} />
                                    <select name="estado" defaultValue={l.estado} className="rounded-lg border border-slate-300 px-2 py-2 text-sm">
                                        {ESTADOS.map((e) => (
                                            <option key={e}>{e}</option>
                                        ))}
                                    </select>
                                    <input
                                        name="nota"
                                        defaultValue={l.nota}
                                        maxLength={300}
                                        placeholder="Nota (ej.: evaluación jueves 10:00)"
                                        className="rounded-lg border border-slate-300 px-3 py-2 text-sm w-64"
                                    />
                                    <button className="rounded-full border border-slate-300 hover:bg-slate-50 text-sm font-semibold px-4 py-2">
                                        Guardar
                                    </button>
                                </form>
                            </div>
                        </li>
                    )
                })}
            </ul>
        </main>
    )
}
