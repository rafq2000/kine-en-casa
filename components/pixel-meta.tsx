"use client"

import Script from "next/script"
import { usePathname } from "next/navigation"
import { useEffect, useRef } from "react"

// Píxel de Meta en todo el sitio: PageView en cada página (también al navegar sin recargar),
// «Contact» en cada clic a WhatsApp/teléfono (medicion-leads.tsx) y «Lead» al enviar el formulario.
export const PIXEL_META = "1418879522962928" // único píxel que permite la cuenta publicitaria 27591817

export function PixelMeta() {
    const ruta = usePathname()
    const primera = useRef(true)
    useEffect(() => {
        if (primera.current) {
            primera.current = false // el PageView de la primera carga lo manda el script de abajo
            return
        }
        window.fbq?.("track", "PageView")
    }, [ruta])
    return (
        <Script id="meta-pixel" strategy="afterInteractive">{`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${PIXEL_META}');fbq('track','PageView');`}</Script>
    )
}
