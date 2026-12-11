import { NextResponse, type NextRequest } from "next/server"
import { TV_DIR, TV_HOSTS } from "@/lib/tv"

// Separa a tela da TV do site oficial:
// - no endereço da TV, qualquer caminho mostra só a tela (e os arquivos/dados
//   que ela usa); o resto do site não abre por esse endereço;
// - no site oficial (e nos endereços de teste), a tela da TV não existe.
const TV_ALLOWED = new Set(["/api/tela", "/api/clima", "/images/brand/logo-circulo.png"])

export function proxy(request: NextRequest) {
  const host = (request.headers.get("host") ?? "").toLowerCase().split(":")[0]
  const { pathname } = request.nextUrl

  if (TV_HOSTS.includes(host)) {
    if (pathname === "/robots.txt") {
      return new NextResponse("User-agent: *\nDisallow: /\n", {
        headers: { "Content-Type": "text/plain; charset=utf-8", "X-Robots-Tag": "noindex, nofollow" },
      })
    }
    const allowed = pathname.startsWith(TV_DIR) || TV_ALLOWED.has(pathname)
    const response = allowed
      ? NextResponse.next()
      : NextResponse.rewrite(new URL(`${TV_DIR}index.html`, request.url))
    response.headers.set("X-Robots-Tag", "noindex, nofollow")
    return response
  }

  if (pathname.startsWith(TV_DIR) && host !== "localhost" && host !== "127.0.0.1") {
    return NextResponse.rewrite(new URL("/pagina-nao-encontrada", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
}
