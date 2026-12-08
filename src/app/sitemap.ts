import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.emboxcaixas.com.br";
  return [
    { url: base, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    { url: `${base}/caixas-para-pizza/`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/caixas-para-hamburguer/`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/caixas-para-doces-e-salgados/`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/caixas-para-bolos/`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/sobre-a-embox/`, changeFrequency: "yearly", priority: 0.7 },
    { url: `${base}/contato/`, changeFrequency: "yearly", priority: 0.7 }
  ];
}
