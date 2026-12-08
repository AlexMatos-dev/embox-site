export const site = {
  name: "EmBox Caixas",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.emboxcaixas.com.br",
  city: "Euclides da Cunha — Bahia",
  instagram: "https://www.instagram.com/emboxcaixas/",
  // Configure NEXT_PUBLIC_WHATSAPP_NUMBER no arquivo .env.local.
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? ""
};

export function getWhatsAppLink(message: string) {
  const number = site.whatsappNumber.replace(/\D/g, "");
  if (!number) return "#contato";
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
