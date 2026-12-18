import type { Metadata } from "next"
import ServicioPage from "@/components/servicio-page"
import { getServicio } from "@/lib/servicios-contenido"

const contenido = getServicio("pediatrica")!
const url = "https://kineum.cl/servicios/pediatrica"
const title = "Kinesiología Pediátrica y Estimulación Temprana a Domicilio"
const description = "Kinesiólogo para bebés y niños en tu casa: estimulación temprana, hipotonía, hipertonía y condiciones congénitas, con orden médica. Santiago oriente y centro."

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "website", locale: "es_CL", siteName: "KINEUM", images: ["/og-image.jpg"] },
}

export default function Page() {
    return <ServicioPage contenido={contenido} especialidadSlug="kinesiologia-pediatrica" />
}
