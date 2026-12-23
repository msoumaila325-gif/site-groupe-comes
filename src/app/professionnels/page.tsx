import type { Metadata } from "next";
import Link from "next/link";
import { REALISATIONS, REGLAGES, categoriesDe, produitsDe } from "@/data/site";
import Photo from "@/components/Photo";
import FormulaireDevis from "@/components/FormulaireDevis";
import { ICONES_CATEGORIE, IcoFleche } from "@/components/Icones";

export const metadata: Metadata = {
  title: "Professionnels : transformateurs, sécurité incendie, mobilier de bureau",
  description: "Fournisseur d'équipements pour les projets au Mali : transformateurs TEK, matériel électrique, sécurité incendie, mobilier de bureau et finitions de chantier. Demande de devis en ligne.",
};

export default function Professionnels() {
  return (
    <>
      <section className="banniere">
        <Photo src="/images/web/hero-energie.jpg" alt="" priority />
        <div className="large" data-entree><p className="sur">Espace professionnels et institutions</p><h1>Fournisseur d&apos;équipements pour les projets au Mali</h1>
          <p>Entreprises du BTP, sociétés d&apos;électricité, ONG et administrations : le matériel, la documentation et les devis dont vous avez besoin.</p>
          <a className="btn btn-ocre" href="#devis">Demander un devis<IcoFleche className="ico" /></a></div>
      </section>

      <section className="large bande">
        <div className="domaines">
          {categoriesDe("professionnels").map((c) => { const I = ICONES_CATEGORIE[c.id]; return (
            <Link href={`/catalogue/${c.id}`} className="domaine" key={c.id} data-entree>
              <span className="domaine-ico">{I && <I className="ico" />}</span>
              <div><h2>{c.nom}</h2><p>{c.description}</p>
                <ul>{produitsDe(c.id).map((p) => <li key={p.id}>{p.nom}</li>)}</ul>
                {c.id === "energie" && <span className="etiquette">Représentant TEK Transformator au Mali</span>}
              </div>
            </Link>
          ); })}
        </div>
      </section>

      <section className="large bande">
        <div className="tete" data-entree><div><p className="sur">Références</p><h2>Quelques réalisations</h2></div></div>
        <div className="realisations">
          {REALISATIONS.map((r) => (
            <figure key={r.titre} data-entree><Photo src={r.image} alt={r.titre} sizes="(max-width: 700px) 50vw, 25vw" /><figcaption><b>{r.titre}</b>{r.lieu}</figcaption></figure>
          ))}
        </div>
      </section>

      <section className="large bande" id="devis">
        <div className="devis" data-entree>
          <div>
            <p className="sur">Demande de devis</p>
            <h2>Décrivez votre besoin, on vous répond.</h2>
            <p>Indiquez le matériel, les quantités et le délai. La demande s&apos;ouvre dans WhatsApp ou dans votre messagerie, déjà rédigée.</p>
            <ul className="contacts-pro">
              <li>Téléphone : <a href={`tel:${REGLAGES.telephone.replace(/\s/g, "")}`}>{REGLAGES.telephone}</a></li>
              <li>Fixe : {REGLAGES.telephonesFixes.join(" · ")}</li>
              <li>E-mail : <a href={`mailto:${REGLAGES.email}`}>{REGLAGES.email}</a></li>
            </ul>
          </div>
          <FormulaireDevis />
        </div>
      </section>
    </>
  );
}
