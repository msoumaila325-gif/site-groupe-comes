import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CATEGORIES, categorie } from "@/data/site";
import Catalogue from "@/components/Catalogue";

type Props = { params: Promise<{ categorie?: string[] }> };

/** Toutes les pages sont générées à l'avance : la navigation peut attendre l'URL. */
export const instant = false;

export function generateStaticParams() {
  return [{ categorie: [] }, ...CATEGORIES.map((c) => ({ categorie: [c.id] }))];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const id = (await params).categorie?.[0];
  const c = id ? categorie(id) : undefined;
  return c
    ? { title: `${c.nom} à Bamako`, description: `${c.description} Disponible chez Groupe CO.M.ES, Hamdallaye ACI 2000, Bamako.` }
    : { title: "Catalogue", description: "Tout le catalogue Groupe CO.M.ES : mobilier, carrelage, énergie, sécurité incendie, mobilier de bureau." };
}

export default async function PageCatalogue({ params }: Props) {
  const morceaux = (await params).categorie ?? [];
  const id = morceaux[0];
  if (morceaux.length > 1 || (id && !categorie(id))) notFound();
  const c = id ? categorie(id) : undefined;
  return (
    <>
      <div className="large titre-page">
        <nav className="fil" aria-label="Fil d'Ariane"><Link href="/">Accueil</Link> / {c ? <><Link href="/catalogue">Catalogue</Link> / {c.nom}</> : "Catalogue"}</nav>
        <h1>{c ? c.nom : "Tout le catalogue"}</h1>
        {c && <p>{c.description}</p>}
      </div>
      <Catalogue key={id ?? "tout"} depart={id} />
    </>
  );
}
