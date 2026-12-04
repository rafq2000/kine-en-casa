import { WHATSAPP } from "@/lib/contacto.mjs"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import Script from "next/script"
import {
    Activity,
    MapPin,
    Car,
    Armchair,
    PackageCheck,
    HandshakeIcon,
    ClipboardList,
    Home,
    CalendarCheck,
    Check,
    ShieldCheck,
    ArrowDown,
} from "lucide-react"
import { SiteFooter } from "@/components/site-footer"
import { FormularioEvaluacion } from "@/components/formulario-evaluacion"
import { BOLETA_TEXTO } from "@/lib/negocio"

// Landing de anuncios (embudo del curso Agency Bylder): una sola acción, el formulario calificador.
// - noindex y fuera del sitemap: es para tráfico pagado, no compite con la portada en Google.
// - Solo datos ya verificados en el sitio (kineum-anuncios/BRIEF.md §1). Sin testimonios, cifras de pacientes,
//   plazos de llegada ni horarios hasta que Ricardo los confirme (T04).
// - Política de salud de Meta: se habla del servicio y del paciente en tercera persona.
// - VSL: pegar aquí la URL de embed (YouTube no listado o Vimeo) cuando esté grabado; vacío = no se muestra.
const VSL_EMBED = ""

export const metadata: Metadata = {
    title: "Evaluación Kinesiológica Gratuita a Domicilio | KINEUM",
    description:
        "Kinesiología a domicilio para adultos mayores, niños y pacientes neurológicos en el sector oriente de Santiago, Chicureo, Santiago Centro y Huechuraba. Evaluación inicial gratuita en la casa, sin compromiso.",
    alternates: { canonical: "https://kineum.cl/evaluacion-gratuita" },
    robots: { index: false, follow: true },
}

const SIN = [
    { icono: Car, titulo: "Sin traslados", texto: "Nadie tiene que subir al auto, pedir un taxi ni bajar escaleras para ir a una consulta." },
    { icono: Armchair, titulo: "Sin salas de espera", texto: "La sesión es en la casa, a la hora que se coordina." },
    { icono: PackageCheck, titulo: "Sin comprar equipos", texto: "El kinesiólogo lleva camilla y equipamiento. No hay que preparar nada." },
    { icono: HandshakeIcon, titulo: "Sin compromiso", texto: "La evaluación es gratis y el precio se conoce antes de decidir." },
]

const PASOS = [
    {
        icono: ClipboardList,
        titulo: "Cuéntanos el caso",
        texto: "Respondes 6 preguntas cortas y se abre WhatsApp con todo listo. Así no hay que explicar dos veces.",
    },
    {
        icono: Home,
        titulo: "Evaluación gratis en la casa",
        texto: "El kinesiólogo evalúa al paciente en su entorno: su cama, su silla, sus escaleras. Recién ahí propone cuántas sesiones y cuánto cuestan.",
    },
    {
        icono: CalendarCheck,
        titulo: "Sesiones de 60 minutos",
        texto: `Si deciden seguir, las sesiones son en la casa, con el equipamiento que el caso necesite y ${BOLETA_TEXTO}.`,
    },
]

const INCLUYE = [
    "Kinesiólogos titulados",
    "Camilla portátil, bandas elásticas y elementos de equilibrio",
    "TENS y ultrasonido cuando el caso lo requiere",
    "Entrenamiento del cuidador para el día a día",
    `${BOLETA_TEXTO[0].toUpperCase()}${BOLETA_TEXTO.slice(1)}, para pedir el reembolso en la Isapre o el seguro complementario según el plan`,
]

const PREGUNTAS = [
    {
        q: "¿Cuánto cuesta?",
        a: (
            <>
                La evaluación inicial es gratis. Después de evaluar, el kinesiólogo propone cuántas sesiones se necesitan y su
                valor, antes de que decidas. Los planes están en{" "}
                <Link href="/precios" className="text-amber-700 underline">
                    precios
                </Link>
                .
            </>
        ),
    },
    {
        q: "¿Trabajan con Isapre?",
        a: "La atención es particular: no tenemos convenios. Emitimos boleta de honorarios después de cada sesión para que pidas el reembolso en la Isapre o el seguro complementario, según la cobertura del plan. Para el reembolso se necesita orden médica.",
    },
    {
        q: "¿Hace falta orden médica?",
        a: "Para la evaluación no. Para el tratamiento sí, y también la piden las isapres para reembolsar.",
    },
    {
        q: "¿En qué comunas atienden?",
        a: "Las Condes, Vitacura, Lo Barnechea, Providencia, La Reina, Ñuñoa, Chicureo, Santiago Centro y Huechuraba (solo Pedro Fontova, El Carmen y Ciudad Empresarial).",
    },
]

function AlFormulario({ claro = false }: { claro?: boolean }) {
    return (
        <a
            href="#formulario"
            className={`inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-semibold transition-colors ${
                claro ? "bg-white text-slate-900 hover:bg-slate-100" : "bg-emerald-700 text-white hover:bg-emerald-800"
            }`}
        >
            Pedir la evaluación gratuita
            <ArrowDown className="h-4 w-4" />
        </a>
    )
}

const PIXEL_META = "1418879522962928" // único píxel que permite la cuenta publicitaria 27591817 (sin portafolio)

export default function EvaluacionGratuitaPage() {
    return (
        <div className="min-h-screen bg-slate-50">
            {/* Píxel de Meta solo en esta landing de anuncios: PageView aquí y «Lead» al enviar el formulario
                (formulario-evaluacion.tsx), para que la campaña optimice por formularios enviados y no por clics. */}
            <Script id="meta-pixel" strategy="afterInteractive">{`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${PIXEL_META}');fbq('track','PageView');`}</Script>
            {/* Cabecera mínima: en una landing de anuncios no hay menú que distraiga de la acción */}
            <header className="bg-slate-900 text-white">
                <div className="container mx-auto px-4 py-4 flex items-center gap-3">
                    <div className="bg-amber-600 p-2 rounded-xl">
                        <Activity className="h-6 w-6 text-white" />
                    </div>
                    <div>
                        <span className="block text-2xl font-bold font-serif tracking-widest">KINEUM</span>
                        <span className="text-[11px] text-slate-300 uppercase tracking-widest">Kinesiología a domicilio</span>
                    </div>
                </div>
            </header>

            <main id="contenido">
                {/* Gancho + promesa + para quién, con el formulario a la vista */}
                <section className="bg-gradient-to-br from-slate-100 via-gray-50 to-amber-50 py-10 md:py-16">
                    <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-10 lg:gap-14 items-stretch">
                        <div className="flex flex-col">
                            <p className="inline-flex items-center gap-2 rounded-full bg-slate-900 text-white text-sm px-4 py-1.5 mb-6">
                                <MapPin className="h-4 w-4 text-amber-400" />
                                Sector oriente de Santiago y Chicureo
                            </p>
                            <h1 className="text-4xl md:text-6xl font-serif font-bold text-slate-900 leading-tight mb-5">
                                Kinesiología sin salir de casa,{" "}
                                <span className="text-amber-700">para niños, adultos y adultos mayores</span>
                            </h1>
                            <p className="text-lg font-semibold text-slate-800 mb-4">
                                Neurológica, respiratoria, traumatológica y después de una cirugía o una hospitalización.
                            </p>
                            <p className="text-xl text-slate-700 leading-relaxed mb-6">
                                Un kinesiólogo titulado va al domicilio con camilla y equipamiento. La primera evaluación es
                                gratis y, antes de decidir, sabes cuántas sesiones se necesitan y cuánto cuestan.
                            </p>
                            <ul className="space-y-2 text-slate-700 mb-8">
                                {[
                                    "Para familias que coordinan la rehabilitación de un adulto mayor",
                                    "Para volver a moverse en casa después de una hospitalización o una cirugía",
                                    "Rehabilitación neurológica (ACV, Parkinson) y respiratoria para niños y adultos",
                                    "Boleta después de cada sesión para pedir el reembolso",
                                ].map((t) => (
                                    <li key={t} className="flex gap-2">
                                        <Check className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
                                        {t}
                                    </li>
                                ))}
                            </ul>
                            <div className="relative mt-auto overflow-hidden rounded-3xl shadow-xl border border-slate-200 aspect-[2/1] lg:aspect-auto lg:flex-1 lg:min-h-64">
                                <Image
                                    src="/elderly-physio-home.png"
                                    alt="Kinesióloga atendiendo a una adulta mayor en su casa"
                                    fill
                                    priority
                                    sizes="(min-width: 1024px) 45vw, 100vw"
                                    className="object-cover"
                                />
                            </div>
                        </div>

                        <div id="formulario" className="scroll-mt-6 bg-white rounded-3xl shadow-xl border border-slate-200 p-6 md:p-8 self-start">
                            <h2 className="text-2xl font-serif font-bold text-slate-900 mb-1">Pide la evaluación gratuita</h2>
                            <p className="text-slate-600 mb-5 text-sm">Toma menos de un minuto.</p>
                            <FormularioEvaluacion />
                        </div>
                    </div>
                </section>

                {VSL_EMBED && (
                    <section className="py-14 bg-slate-900">
                        <div className="container mx-auto px-4 max-w-3xl">
                            <h2 className="text-2xl md:text-3xl font-serif font-bold text-white text-center mb-6">
                                Así es una sesión de kinesiología en casa
                            </h2>
                            <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl">
                                <iframe
                                    src={VSL_EMBED}
                                    title="Así es una sesión de kinesiología en casa"
                                    className="w-full h-full"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
                                    allowFullScreen
                                />
                            </div>
                        </div>
                    </section>
                )}

                {/* Negación del mercado: lo que el paciente y la familia se ahorran */}
                <section className="py-14 bg-white">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <h2 className="text-3xl font-serif font-bold text-slate-900 text-center mb-10">
                            La rehabilitación, donde el paciente vive
                        </h2>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                            {SIN.map(({ icono: Icono, titulo, texto }) => (
                                <div key={titulo} className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                                    <Icono className="h-8 w-8 text-amber-700 mb-3" />
                                    <h3 className="font-bold text-slate-900 mb-1">{titulo}</h3>
                                    <p className="text-sm text-slate-600">{texto}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Mecanismo en 3 pasos */}
                <section className="py-14">
                    <div className="container mx-auto px-4 max-w-5xl">
                        <h2 className="text-3xl font-serif font-bold text-slate-900 text-center mb-10">Cómo funciona</h2>
                        <ol className="grid md:grid-cols-3 gap-6">
                            {PASOS.map(({ icono: Icono, titulo, texto }, i) => (
                                <li key={titulo} className="relative rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
                                    <span className="absolute -top-4 left-6 bg-slate-900 text-amber-400 font-bold rounded-full h-8 w-8 flex items-center justify-center">
                                        {i + 1}
                                    </span>
                                    <Icono className="h-8 w-8 text-emerald-700 mb-3 mt-2" />
                                    <h3 className="font-bold text-slate-900 mb-2">{titulo}</h3>
                                    <p className="text-sm text-slate-600">{texto}</p>
                                </li>
                            ))}
                        </ol>
                    </div>
                </section>

                {/* Qué incluye + quién está detrás */}
                <section className="py-14 bg-white">
                    <div className="container mx-auto px-4 max-w-5xl grid md:grid-cols-2 gap-10 items-center">
                        <div>
                            <h2 className="text-3xl font-serif font-bold text-slate-900 mb-6">Qué incluye cada atención</h2>
                            <ul className="space-y-3">
                                {INCLUYE.map((t) => (
                                    <li key={t} className="flex gap-3 text-slate-700">
                                        <Check className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
                                        {t}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="space-y-5">
                            <figure className="flex items-center gap-5 rounded-2xl border border-slate-200 bg-slate-50 p-5">
                                <Image
                                    src="/equipo/francisca-gottschalk-kinesiologa-kineum.jpg"
                                    alt="Francisca Gottschalk, kinesióloga y directora de KINEUM"
                                    width={112}
                                    height={112}
                                    className="rounded-full object-cover h-24 w-24 shrink-0 border-4 border-amber-100"
                                />
                                <figcaption>
                                    <span className="block font-bold text-slate-900 text-lg">Francisca Gottschalk</span>
                                    <span className="text-slate-600">Kinesióloga y directora de KINEUM</span>
                                </figcaption>
                            </figure>
                            {/* Reversión de riesgo honesta: solo lo que el sitio ya promete */}
                            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-5 flex gap-4">
                                <ShieldCheck className="h-8 w-8 text-amber-700 shrink-0" />
                                <div>
                                    <h3 className="font-bold text-slate-900 mb-1">Nuestro compromiso</h3>
                                    <p className="text-sm text-slate-700">
                                        La evaluación es gratis y sin compromiso. Si el caso no corresponde a kinesiología, te
                                        lo decimos y te orientamos sobre a quién consultar. No tomamos casos que no
                                        correspondan solo para vender sesiones.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Objeciones frecuentes */}
                <section className="py-14">
                    <div className="container mx-auto px-4 max-w-3xl">
                        <h2 className="text-3xl font-serif font-bold text-slate-900 text-center mb-8">Preguntas frecuentes</h2>
                        <div className="space-y-3">
                            {PREGUNTAS.map(({ q, a }) => (
                                <details key={q} className="group rounded-2xl border border-slate-200 bg-white px-6 py-4">
                                    <summary className="cursor-pointer font-semibold text-slate-900 list-none flex justify-between">
                                        {q}
                                        <span className="text-amber-700 group-open:rotate-45 transition-transform">+</span>
                                    </summary>
                                    <p className="mt-3 text-slate-700">{a}</p>
                                </details>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Llamado final: la misma única acción */}
                <section className="py-16 bg-slate-900 text-white text-center">
                    <div className="container mx-auto px-4 max-w-2xl">
                        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
                            El primer paso es una evaluación gratis, en la casa
                        </h2>
                        <p className="text-slate-300 mb-8">Responde 6 preguntas y coordinamos por WhatsApp.</p>
                        <AlFormulario claro />
                        <p className="text-sm text-slate-400 mt-6">
                            ¿Prefieres escribir directo?{" "}
                            <a
                                href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hola, quiero agendar una evaluación gratuita de kinesiología a domicilio. Mi comuna es: ")}`}
                                target="_blank"
                                rel="noopener"
                                data-cta="landing-directo"
                                className="underline hover:text-white"
                            >
                                Abrir WhatsApp
                            </a>
                        </p>
                    </div>
                </section>
            </main>
            <SiteFooter />
        </div>
    )
}
