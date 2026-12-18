import type { Metadata } from "next"
import ServicioPage from "@/components/servicio-page"
import { getServicio } from "@/lib/servicios-contenido"

const contenido = getServicio("dermatofuncional")!
const url = "https://kineum.cl/servicios/dermatofuncional"
const title = "Drenaje Linfático Post Cirugía Plástica a Domicilio | KINEUM"
const description = "Kinesiología dermatofuncional en tu casa: drenaje linfático tras abdominoplastia, lipo, lifting o mamoplastia, linfedema y cicatrices. Con indicación de tu cirujano."

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "website", locale: "es_CL", siteName: "KINEUM", images: ["/og-image.jpg"] },
}

export default function Page() {
    return <ServicioPage contenido={contenido} especialidadSlug="kinesiologia-dermatofuncional" />
}
