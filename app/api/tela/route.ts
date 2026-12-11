import { stats } from "@/lib/data"
import { gymTime, openIntervals } from "@/lib/gym-hours"

// Dados da tela da TV (public/tv-cg/): hora certa do servidor, horários de
// funcionamento já calculados (feriados incluídos) para os próximos dias e as
// frases da faixa. Tudo vem do mesmo lugar que o site usa, então mudar um
// horário ou um número em lib/data.ts muda a TV também.
export const dynamic = "force-dynamic"

function statText(item: (typeof stats)[number]) {
  if ("highlight" in item) return `${item.highlight} · ${item.label}`
  const value = item.decimals ? item.value.toFixed(item.decimals) : String(item.value)
  return `${value}${item.suffix ?? ""} ${item.label}`
}

export function GET(request: Request) {
  const now = new Date()
  const t = gymTime(now)
  const wall = Date.UTC(t.year, t.month - 1, t.day, t.hour, t.minute, t.second)
  // ?de=<ms>: horários a partir de outra data (usado no modo de teste da tela).
  const from = Number(new URL(request.url).searchParams.get("de"))
  const start = Number.isFinite(from) && from > 0 ? new Date(from) : now
  return Response.json(
    {
      now: now.getTime(),
      tzOffsetMinutes: Math.round((wall - now.getTime()) / 60_000),
      intervals: openIntervals(start, 9),
      messages: ["No pain no gain · Sem dor sem ganho", ...stats.map(statText)],
      // Quando o site é publicado de novo, a TV percebe e recarrega sozinha.
      build: process.env.VERCEL_GIT_COMMIT_SHA ?? "local",
    },
    { headers: { "Cache-Control": "no-store" } },
  )
}
