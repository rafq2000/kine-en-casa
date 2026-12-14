import { rutasRetiradas } from './lib/rutas-retiradas.mjs'

/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    // unoptimized: true, // Commented out to enable optimization
  },
  async redirects() {
    return [
      // T18: el dominio de Vercel no debe servir el sitio duplicado. Host exacto, para no afectar las previews.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'kine-en-casa.vercel.app' }],
        destination: 'https://kineum.cl/:path*',
        permanent: true,
      },
      // Comunas fuera de cobertura: las del 29-09-2026 y, desde el 9-nov-2026, Macul
      ...rutasRetiradas.map((r) => ({ source: r.de, destination: r.a, permanent: true })),
      // Fase 2 (T37, opción A, 7-oct-2026): las páginas especialidad+comuna se consolidaron en su hub.
      // El destino no lleva #especialidad: Next lo codificaría como %23. Solo las 9 comunas vigentes
      // (9-nov-2026: entra huechuraba; macul pasó a lib/rutas-retiradas.mjs; 14-dic-2026: vuelve penalolen).
      {
        source:
          '/:esp(kinesiologia-geriatrica|kinesiologia-respiratoria|kinesiologia-traumatologica|rehabilitacion-neurologica|rehabilitacion-postquirurgica)-:comuna(las-condes|vitacura|providencia|nunoa|la-reina|penalolen|lo-barnechea|huechuraba|santiago-centro)',
        destination: '/kinesiologo-a-domicilio-:comuna',
        permanent: true,
      },
      {
        source: '/blog/drenaje-linfatico-manual',
        destination: '/blog/drenaje-linfatico-post-operatorio-domicilio',
        permanent: true,
      },
      {
        source: '/blog/suelo-pelvico-mujer',
        destination: '/blog/kinesiologia-piso-pelvico-post-parto-domicilio',
        permanent: true,
      },
      // Fase 2 (T39): la guía de ergonomía se absorbió en la sección "trabajo sentado" del post de lumbago
      {
        source: '/blog/ergonomia-home-office-guia-2024',
        destination: '/blog/lumbago-agudo-que-hacer',
        permanent: true,
      },
      // Fase 2 (T40): poda de posts delgados sin clics (GSC, historial completo desde el 4-jul-2026)
      {
        source: '/blog/bruxismo-dolor-cervical',
        destination: '/blog/cervicalgia-mareos',
        permanent: true,
      },
      {
        source: '/blog/sarcopenia-fuerza-es-salud',
        destination: '/servicios/geriatrica',
        permanent: true,
      },
      {
        source: '/blog/kinesiologia-post-covid',
        destination: '/servicios/respiratoria',
        permanent: true,
      },
      // www.kineum.cl -> kineum.cl lo hace Vercel a nivel de dominio (308) antes de llegar a Next;
      // la regla que había aquí nunca se ejecutaba (verificado el 7-oct-2026).
      // Contenido Fonasa retirado: KINEUM es servicio particular.
      // 301 hacia las guias de reembolso/precios que si aplican.
      {
        source: '/blog/kinesiologia-fonasa-libre-eleccion',
        destination: '/blog/reembolso-isapre-kinesiologia',
        permanent: true,
      },
      {
        source: '/blog/codigos-fonasa-kinesiologia-2026',
        destination: '/blog/cuanto-cuesta-kinesiologia-a-domicilio-santiago',
        permanent: true,
      },
      // 23-nov-2026: el grupo de precios queda en /precios y el post de cuánto cuesta (dueño de
      // "cuánto cobra un kinesiólogo particular"). Este post nunca se indexó.
      {
        source: '/blog/cuanto-cobra-kinesiologo-particular',
        destination: '/blog/cuanto-cuesta-kinesiologia-a-domicilio-santiago',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
