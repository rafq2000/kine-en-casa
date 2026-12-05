"use client"
import { WHATSAPP } from "@/lib/contacto.mjs"

import { useEffect } from "react"

// Registro de cada clic a WhatsApp o al teléfono, con la página, la ubicación del botón (data-cta, o
// cabecera/pie/contenido), el anuncio kNN si la visita vino de uno y el origen de la visita.
// Va a tres lugares, cada uno opcional: /api/clic (registro propio, se ve en /leads), el píxel de Meta
// («Contact») y Umami si está configurado. Nada de esto puede romper el clic.

declare global {
    interface Window {
        umami?: { track: (evento: string, datos?: Record<string, string>) => void }
        fbq?: (...args: unknown[]) => void
    }
}

const CLAVE_ORIGEN = "kineum_origen"

function origenDeLaVisita(): string {
    try {
        const guardado = sessionStorage.getItem(CLAVE_ORIGEN)
        if (guardado) return guardado
        const utm = new URLSearchParams(location.search).get("utm_source")
        let o = utm || ""
        if (!o && document.referrer) {
            const h = new URL(document.referrer).hostname.replace(/^www\./, "")
            if (h && !h.endsWith("kineum.cl")) o = h
        }
        o = o || "directo"
        sessionStorage.setItem(CLAVE_ORIGEN, o)
        return o
    } catch {
        return "directo"
    }
}

function anuncio(): string {
    try {
        const c = sessionStorage.getItem("kineum_anuncio") // la guarda components/codigo-anuncio.tsx
        return c && /^k\d{2}$/.test(c) ? c : ""
    } catch {
        return ""
    }
}

export function MedicionLeads() {
    useEffect(() => {
        origenDeLaVisita() // se fija en la primera página de la visita
        const alClic = (e: MouseEvent) => {
            try {
                const a = (e.target as Element | null)?.closest?.<HTMLAnchorElement>(
                    `a[href*="wa.me/${WHATSAPP}"], a[href*="api.whatsapp.com"], a[href^="tel:"]`,
                )
                if (!a) return
                const tipo = a.getAttribute("href")!.startsWith("tel:") ? "telefono" : "whatsapp"
                const ubicacion =
                    a.dataset.cta || (a.closest("header") ? "cabecera" : a.closest("footer") ? "pie" : "contenido")
                const datos = { tipo, pagina: location.pathname, ubicacion, anuncio: anuncio(), origen: origenDeLaVisita() }
                const cuerpo = JSON.stringify(datos)
                if (!navigator.sendBeacon?.("/api/clic", new Blob([cuerpo], { type: "text/plain" }))) {
                    fetch("/api/clic", { method: "POST", body: cuerpo, keepalive: true }).catch(() => {})
                }
                window.fbq?.("track", "Contact", { content_name: tipo, content_category: ubicacion })
                window.umami?.track(tipo === "telefono" ? "clic_telefono" : "clic_whatsapp", {
                    pagina: datos.pagina,
                    ubicacion,
                })
            } catch {
                // la medición nunca debe romper el clic
            }
        }
        document.addEventListener("click", alClic, true)
        return () => document.removeEventListener("click", alClic, true)
    }, [])
    return null
}
