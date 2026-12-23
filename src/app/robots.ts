import type { MetadataRoute } from "next";
import { REGLAGES } from "@/data/site";

/** Tant que REGLAGES.demo vaut true, rien n'est indexé. */
export default function robots(): MetadataRoute.Robots {
  return REGLAGES.demo
    ? { rules: { userAgent: "*", disallow: "/" } }
    : { rules: { userAgent: "*", allow: "/" }, sitemap: `${REGLAGES.url}/sitemap.xml` };
}
