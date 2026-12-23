import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PRODUITS, REGLAGES, categorie, espaceDe, produit, produitsDe } from "@/data/site";
import { messageProduit } from "@/lib/whatsapp";
import Galerie from "@/components/Galerie";
import BoutonWhatsapp from "@/components/BoutonWhatsapp";
import BoutonListe from "@/components/BoutonListe";
import CarteProduit from "@/components/CarteProduit";

type Props = { params: Promise<{ id: string }> };

/** Toutes les pages sont générées à l'avance : la navigation peut attendre l'URL. */
export const instant = false;

export function generateStaticParams() {
  return PRODUITS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = produit((await params).id);
  if (!p) return {};
  return { title: p.nom, description: `${p.nom} : ${p.resume} ${p.description}`.slice(0, 160),
    openGraph: { title: p.nom, description: p.resume, images: [p.images[0]] } };
}

export default async function FicheProduit({ params }: Props) {
  const p = produit((await params).id);
  if (!p) notFound();
  const c = categorie(p.categorie)!;
  const pro = espaceDe(p) === "professionnels";
  const proches = [...produitsDe(c.id).filter((x) => x.id !== p.id), ...PRODUITS.filter((x) => x.categorie !== c.id && espaceDe(x) === espaceDe(p))].slice(0, 4);
  const jsonLd = { "@context": "https://schema.org", "@type": "Product", name: p.nom, description: p.description, image: p.images.map((i) => REGLAGES.url + i),
    category: c.nom, ...(p.marque ? { brand: { "@type": "Brand", name: p.marque } } : {}), seller: { "@type": "Organization", name: REGLAGES.nom } };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="large">
        <nav className="fil" aria-label="Fil d'Ariane"><Link href="/">Accueil</Link> / <Link href={`/${espaceDe(p)}`}>{pro ? "Professionnels" : "Particuliers"}</Link> / <Link href={`/catalogue/${c.id}`}>{c.nom}</Link> / {p.nom}</nav>
      </div>
      <div className="large fiche">
        <Galerie images={p.images} nom={p.nom} />
        <div className="fiche-infos">
          <p className="sur">{c.nom}{p.marque && ` · ${p.marque}`}</p>
          <h1>{p.nom}</h1>
          <p className="fiche-resume">{p.resume}</p>
          <p>{p.description}</p>
          <ul className="details">{p.details.map((d) => <li key={d}>{d}</li>)}</ul>
          <div className="fiche-actions">
            <BoutonWhatsapp message={messageProduit(p.id)}>{pro ? "Demander un devis" : "Demander le prix"}</BoutonWhatsapp>
            <BoutonListe id={p.id} />
          </div>
          <p className="aide">{pro ? <>Pour un dossier complet, utilisez le <Link href="/professionnels#devis">formulaire de devis</Link>.</> : <>À voir au showroom : {REGLAGES.adresse.ligne2}, {REGLAGES.adresse.ville}.</>}</p>
        </div>
      </div>
      <section className="large bande"><h2 className="sous-titre">À voir aussi</h2>
        <div className="grille">{proches.map((x) => <CarteProduit key={x.id} p={x} />)}</div></section>
    </>
  );
}
