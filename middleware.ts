// /leads es privado: usuario «kineum» y la clave de LEADS_CLAVE (variable de Vercel). Sin la variable, nadie entra.
import { NextResponse, type NextRequest } from "next/server"

export function middleware(req: NextRequest) {
    const clave = process.env.LEADS_CLAVE
    const auth = req.headers.get("authorization") ?? ""
    if (clave && auth === `Basic ${btoa(`kineum:${clave}`)}`) return NextResponse.next()
    return new NextResponse("Acceso restringido", {
        status: 401,
        headers: { "WWW-Authenticate": 'Basic realm="Leads KINEUM", charset="UTF-8"' },
    })
}

export const config = { matcher: ["/leads", "/leads/:path*"] }
