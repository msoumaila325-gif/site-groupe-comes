import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES, REGLAGES } from "@/data/site";
import Photo from "@/components/Photo";
import { ICONES_CATEGORIE } from "@/components/Icones";

export const metadata: Metadata = {
  title: "Le groupe",
  description: `${REGLAGES.nom} (${REGLAGES.nomLong}) : entreprise malienne créée en ${REGLAGES.creation}, importateur et distributeur à Bamako.`,
};

export default function Groupe() {
  const ans = REGLAGES.annee - REGLAGES.creation;
  return (
    <>
      <section className="large groupe bande">
        <div className="groupe-photo" data-entree><Photo src="/images/web/immeuble.jpg" alt="Bamako, où se trouve le siège du groupe" sizes="(max-width: 900px) 100vw, 45vw" priority /></div>
        <div data-entree>
          <p className="sur">Le groupe</p>
          <h1>Une entreprise malienne qui grandit depuis {REGLAGES.creation}</h1>
          <p className="intro">Le {REGLAGES.nomLong} importe et distribue des équipements de finition, d&apos;ameublement et d&apos;énergie pour le bâtiment et les réseaux électriques.</p>
          <p>Sous la direction de son Président Directeur Général, {REGLAGES.pdg}, le groupe accompagne aussi bien les familles qui aménagent leur maison que les grands projets publics et privés du pays.</p>
          <p>Le siège et le showroom sont réunis dans l&apos;immeuble du groupe, à {REGLAGES.adresse.ligne2}, {REGLAGES.adresse.ville}.</p>
          <dl className="stats">
            <div><dt>d&apos;activité</dt><dd>{ans} ans</dd></div>
            <div><dt>rayons</dt><dd>{CATEGORIES.length}</dd></div>
            <div><dt>abonnés Facebook</dt><dd>{REGLAGES.abonnesFacebook}</dd></div>
          </dl>
        </div>
      </section>
      <section className="large bande">
        <h2 className="sous-titre">Nos métiers</h2>
        <div className="metiers">
          {CATEGORIES.map((c) => { const I = ICONES_CATEGORIE[c.id]; return (
            <Link key={c.id} href={`/catalogue/${c.id}`} data-entree>{I && <I className="ico" />}<b>{c.nom}</b><span>{c.description}</span></Link>
          ); })}
        </div>
      </section>
    </>
  );
}
