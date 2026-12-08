import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.emboxcaixas.com.br"),
  title: {
    default: "EmBox Caixas | Embalagens personalizadas",
    template: "%s | EmBox Caixas"
  },
  description: "Conheça a EmBox Caixas, fabricante de embalagens para pizzas, hambúrgueres, doces, salgados e bolos. Solicite um orçamento.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "EmBox Caixas | Embalagens que levam sua marca mais longe",
    description: "Caixas e embalagens para valorizar a apresentação dos seus produtos.",
    url: "https://www.emboxcaixas.com.br",
    siteName: "EmBox Caixas",
    locale: "pt_BR",
    type: "website"
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
