import type { MetadataRoute } from "next";
import { CATEGORIES, PRODUITS, REGLAGES } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (c: string) => `${REGLAGES.url}${c}`;
  return [
    ...["", "/particuliers", "/professionnels", "/catalogue", "/groupe", "/contact"].map((c) => ({ url: u(c), priority: c ? 0.8 : 1 })),
    ...CATEGORIES.map((c) => ({ url: u(`/catalogue/${c.id}`), priority: 0.7 })),
    ...PRODUITS.map((p) => ({ url: u(`/produit/${p.id}`), priority: 0.6 })),
  ];
}
