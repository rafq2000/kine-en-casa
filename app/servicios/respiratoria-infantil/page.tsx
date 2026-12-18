import type { Metadata } from "next"
import ServicioPage from "@/components/servicio-page"
import { getServicio } from "@/lib/servicios-contenido"

const contenido = getServicio("respiratoria-infantil")!
const url = "https://kineum.cl/servicios/respiratoria-infantil"
const title = "Kinesiología Respiratoria Infantil a Domicilio | KINEUM"
const description = "KTR para lactantes y niños en tu casa: bronquiolitis, SBO y neumonía, con orden del pediatra. Las Condes, Vitacura, Providencia, Ñuñoa y más comunas."

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "website", locale: "es_CL", siteName: "KINEUM", images: ["/og-image.jpg"] },
}

export default function Page() {
    return <ServicioPage contenido={contenido} especialidadSlug="kinesiologia-respiratoria-infantil" />
}
