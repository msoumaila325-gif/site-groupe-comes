import type { Metadata } from "next";
import Link from "next/link";
import { categoriesDe, produitsDe } from "@/data/site";
import CarteProduit from "@/components/CarteProduit";
import Photo from "@/components/Photo";
import { IcoFleche } from "@/components/Icones";

export const metadata: Metadata = {
  title: "Particuliers : chambres, salons, carrelage",
  description: "Chambres à coucher, salons, carrelage et finitions à Bamako. Demandez le prix sur WhatsApp ou venez au showroom de Hamdallaye ACI 2000.",
};

export default function Particuliers() {
  return (
    <>
      <section className="banniere">
        <Photo src="/images/web/hero-chambre.jpg" alt="" priority />
        <div className="large" data-entree><p className="sur">Espace particuliers</p><h1>Pour votre intérieur, à Bamako</h1><p>Mobilier, carrelage et finitions : choisissez ici, demandez le prix sur WhatsApp, venez voir au showroom.</p></div>
      </section>
      {categoriesDe("particuliers").map((c) => (
        <section className="large bande" key={c.id}>
          <div className="tete" data-entree><div><h2>{c.nom}</h2><p>{c.description}</p></div>
            <Link className="lien-fin" href={`/catalogue/${c.id}`}>Tout voir<IcoFleche className="ico" /></Link></div>
          <div className="grille">{produitsDe(c.id).map((p) => <CarteProduit key={p.id} p={p} />)}</div>
        </section>
      ))}
    </>
  );
}
