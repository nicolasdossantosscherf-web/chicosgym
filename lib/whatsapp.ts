import { brand } from "./data"

// Toda mensagem para o WhatsApp da academia começa com esta identificação,
// pra equipe saber na hora que o contato veio do site.
export const WHATSAPP_GREETING = "Oi, vim pelo site da Chico's Gym!"

/** Link que abre a conversa com a academia já com a mensagem pronta. */
export function gymWhatsappUrl(message?: string) {
  const body = message?.trim()
  const text = !body
    ? WHATSAPP_GREETING
    : body.includes("\n")
      ? `${WHATSAPP_GREETING}\n\n${body}`
      : `${WHATSAPP_GREETING} ${body}`
  return `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(text)}`
}
