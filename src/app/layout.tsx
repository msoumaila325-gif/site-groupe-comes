import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { REGLAGES, CATEGORIES } from "@/data/site";
import { SelectionProvider } from "@/components/Selection";
import EnTete from "@/components/EnTete";
import PiedDePage from "@/components/PiedDePage";
import Reveal from "@/components/Reveal";
import { lienWhatsapp, messageQuestion } from "@/lib/whatsapp";
import { IcoWhatsapp } from "@/components/Icones";

const titres = Fraunces({ subsets: ["latin"], weight: ["600", "700"], variable: "--f-titre" });
const texte = Inter({ subsets: ["latin"], variable: "--f-texte" });

const description = `${REGLAGES.nom}, importateur et distributeur à Bamako depuis ${REGLAGES.creation} : chambres à coucher, salons, carrelage, mobilier de bureau, transformateurs électriques et sécurité incendie. Showroom à Hamdallaye ACI 2000. Prix et devis sur WhatsApp.`;

export const metadata: Metadata = {
  metadataBase: new URL(REGLAGES.url),
  title: { default: `${REGLAGES.nom} Bamako | Mobilier, carrelage, transformateurs et sécurité incendie au Mali`, template: `%s | ${REGLAGES.nom} Bamako` },
  description,
  keywords: ["Groupe COMES", "CO.M.ES", "Bamako", "Mali", "mobilier Bamako", "chambre à coucher Bamako", "carrelage Bamako", "transformateur Mali", "TEK Transformator", "extincteur Bamako", "mobilier de bureau Mali"],
  // Site de démonstration : Google ne doit pas l'indexer. Passer REGLAGES.demo à false au lancement.
  robots: REGLAGES.demo ? { index: false, follow: false } : { index: true, follow: true },
  openGraph: { type: "website", locale: "fr_FR", siteName: REGLAGES.nom, title: `${REGLAGES.nom} : finitions, ameublement et énergie à Bamako`, description, images: ["/images/web/hero-chambre.jpg"] },
  icons: { icon: "/images/logo/favicon.png", apple: "/images/logo/favicon.png" },
};
export const viewport: Viewport = { themeColor: "#127c4b" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeGoodsStore",
  name: REGLAGES.nom,
  alternateName: REGLAGES.nomLong,
  description: REGLAGES.intro,
  url: REGLAGES.url,
  logo: `${REGLAGES.url}/images/logo/logo-complet.png`,
  foundingDate: String(REGLAGES.creation),
  telephone: REGLAGES.telephone.replace(/\s/g, ""),
  email: REGLAGES.email,
  address: { "@type": "PostalAddress", streetAddress: `${REGLAGES.adresse.ligne1}, ${REGLAGES.adresse.ligne2}`, addressLocality: REGLAGES.adresse.ville, addressCountry: "ML" },
  areaServed: "Mali",
  founder: { "@type": "Person", name: REGLAGES.pdg },
  sameAs: [REGLAGES.facebook],
  hasOfferCatalog: { "@type": "OfferCatalog", name: "Catalogue", itemListElement: CATEGORIES.map((c) => ({ "@type": "OfferCatalog", name: c.nom })) },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${titres.variable} ${texte.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a className="saut" href="#contenu">Aller au contenu</a>
        {REGLAGES.demo && <div className="bandeau-demo"><strong>Maquette de démonstration</strong> non officielle · photos provisoires</div>}
        <SelectionProvider>
          <EnTete />
          <main id="contenu">{children}</main>
          <PiedDePage />
        </SelectionProvider>
        <a className="wa-flottant" href={lienWhatsapp(messageQuestion(""))} target="_blank" rel="noopener noreferrer" aria-label="Écrire sur WhatsApp">
          <IcoWhatsapp className="ico" />
        </a>
        <Reveal />
      </body>
    </html>
  );
}
