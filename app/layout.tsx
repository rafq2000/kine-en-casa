import { TEL } from "@/lib/contacto.mjs"
import type React from "react"
import type { Metadata } from "next"
import "./globals.css"
import { Analytics } from "@vercel/analytics/react"
import Script from "next/script"
import { MedicionLeads } from "@/components/medicion-leads"
import { CodigoAnuncio } from "@/components/codigo-anuncio"
import { PixelMeta } from "@/components/pixel-meta"
import { comunas, TARIFA_PROPIA_TEXTO } from "@/lib/comunas-data"
import { HORARIO_SCHEMA } from "@/lib/negocio"

// Sin next/font: Geist y Manrope se declaraban pero ningún estilo usaba sus variables (el sitio
// usa las fuentes del sistema de Tailwind) y solo agregaban una hoja CSS que bloqueaba el render.

const siteUrl = "https://kineum.cl"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Kinesiología a Domicilio en Santiago | KINEUM",
  description:
    "Kinesiología a domicilio en el oriente y centro de Santiago y en Chicureo. Evaluación inicial gratuita, sesiones de 60 minutos y boleta para tu Isapre.",
  keywords: [
    "kinesiólogo a domicilio",
    "kinesiología a domicilio",
    "kine a domicilio santiago",
    "kinesiología a domicilio las condes",
    "kinesiología a domicilio vitacura",
    "kinesiología respiratoria a domicilio",
    "neurorehabilitación a domicilio",
    "fisioterapia geriatrica santiago",
  ],
  authors: [{ name: "KINEUM" }],
  creator: "KINEUM",
  publisher: "KINEUM",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "KINEUM: Kinesiología a Domicilio en Santiago",
    description:
      "Kinesiología a domicilio en el oriente y centro de Santiago y en Chicureo. Evaluación inicial gratuita, sesiones de 60 minutos y boleta para tu Isapre.",
    type: "website",
    locale: "es_CL",
    siteName: "KINEUM",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "KINEUM, kinesiología a domicilio en Santiago",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.jpg"],
  },
  verification: {
    google: "google3150a05fdaef1b10",
  },
  category: "Salud",
  generator: "Next.js",
}

// Schema.org LocalBusiness structured data
const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  "@id": `${siteUrl}/#organization`,
  name: "KINEUM",
  legalName: "Kineum SpA",
  description:
    "Kinesiología a domicilio en 8 comunas del sector oriente y centro de Santiago y en Chicureo. Evaluación inicial gratuita, sesiones de 60 minutos y boleta para tu Isapre.",
  url: siteUrl,
  telephone: `${TEL}`,
  // email: contacto@kineum.cl no recibe correo (el dominio no tiene MX, 7-oct-2026); vuelve cuando funcione
  image: `${siteUrl}/og-image.jpg`,
  logo: `${siteUrl}/logo.png`,
  priceRange: "$$",
  currenciesAccepted: "CLP",
  // Medios de pago (paymentAccepted): no se declaran hasta que Ricardo los confirme (T04f).
  // Negocio de area de servicio: atiende en el domicilio del paciente, no recibe publico
  // en una direccion. Sin calle mientras T04a no confirme la direccion de la ficha de Google.
  address: {
    "@type": "PostalAddress",
    addressLocality: "Santiago",
    addressRegion: "Región Metropolitana",
    addressCountry: "CL",
  },
  // Solo las zonas atendidas (8 comunas y Chicureo)
  areaServed: comunas.map((c) => ({
    "@type": c.comunaOficial ? "Place" : "City",
    name: c.nombre,
    containedInPlace: { "@type": "AdministrativeArea", name: "Región Metropolitana, Chile" },
  })),
  openingHoursSpecification: HORARIO_SCHEMA,
  makesOffer: [
    {
      "@type": "Offer",
      name: "Plan Essential: 4 sesiones de kinesiología a domicilio",
      description: "4 sesiones mensuales de 60 minutos en el domicilio del paciente, con evaluación inicial gratuita.",
      price: "160000",
      priceCurrency: "CLP",
      availability: "https://schema.org/InStock",
      url: `${siteUrl}/precios`,
    },
    {
      "@type": "Offer",
      name: "Plan Premium: 10 sesiones de kinesiología a domicilio",
      description: `10 sesiones mensuales de 60 minutos en el domicilio del paciente (35.000 pesos por sesión), con evaluación inicial gratuita. ${TARIFA_PROPIA_TEXTO}.`,
      price: "350000",
      priceCurrency: "CLP",
      availability: "https://schema.org/InStock",
      url: `${siteUrl}/precios`,
    },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Servicios de Kinesiología a Domicilio",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "MedicalTherapy",
          name: "Kinesiología Geriátrica",
          description: "Rehabilitación para adultos mayores en su hogar",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "MedicalTherapy",
          name: "Kinesiología Respiratoria",
          description: "Tratamiento de problemas respiratorios, EPOC, post-COVID y neumonía",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "MedicalTherapy",
          name: "Kinesiología Traumatológica",
          description: "Rehabilitación de fracturas, esguinces y lesiones musculares y de tendones",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "MedicalTherapy",
          name: "Kinesiología Neurológica",
          description: "Tratamiento de secuelas de ACV, Parkinson, esclerosis múltiple y parálisis facial",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "MedicalTherapy",
          name: "Rehabilitación Postquirúrgica",
          description: "Recuperación en casa después de cirugías ortopédicas",
        },
      },
    ],
  },
  // sameAs: solo perfiles oficiales de KINEUM. Agregar la ficha de Google (Maps) cuando quede verificada.
  sameAs: ["https://www.facebook.com/profile.php?id=61596589874417"],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es-CL" className="antialiased">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body className="font-sans">
        {children}
        <CodigoAnuncio />
        <MedicionLeads />
        <PixelMeta />
        <Analytics />
        {/* Umami (sin cookies): solo si está configurado el Website ID en Vercel */}
        {process.env.NEXT_PUBLIC_UMAMI_ID && (
          <Script
            src="https://cloud.umami.is/script.js"
            data-website-id={process.env.NEXT_PUBLIC_UMAMI_ID}
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  )
}
