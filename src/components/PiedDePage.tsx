import Link from "next/link";
import Image from "next/image";
import { REGLAGES, categoriesDe } from "@/data/site";
import { CREDITS } from "@/data/credits";

export default function PiedDePage() {
  const a = REGLAGES.adresse;
  return (
    <footer className="pied">
      <div className="large pied-grille">
        <div>
          <Image className="pied-logo" src="/images/logo/logo-complet.png" alt={`Logo ${REGLAGES.nom}`} width={190} height={153} />
          <p>{REGLAGES.intro}</p>
          <a className="fb" href={REGLAGES.facebook} target="_blank" rel="noopener noreferrer">Suivez-nous sur Facebook · {REGLAGES.abonnesFacebook} abonnés</a>
        </div>
        <div><h2>Particuliers</h2><ul>{categoriesDe("particuliers").map((c) => <li key={c.id}><Link href={`/catalogue/${c.id}`}>{c.nom}</Link></li>)}</ul></div>
        <div><h2>Professionnels</h2><ul>{categoriesDe("professionnels").map((c) => <li key={c.id}><Link href={`/catalogue/${c.id}`}>{c.nom}</Link></li>)}<li><Link href="/professionnels#devis">Demande de devis</Link></li></ul></div>
        <div><h2>Nous trouver</h2>
          <address>{a.ligne1}<br />{a.ligne2}, {a.ville}<br /><a href={`tel:${REGLAGES.telephone.replace(/\s/g, "")}`}>{REGLAGES.telephone}</a><br /><a href={`mailto:${REGLAGES.email}`}>{REGLAGES.email}</a></address>
          <p>{REGLAGES.horaires}</p>
        </div>
      </div>
      <div className="large pied-bas">
        <span>© {REGLAGES.annee} {REGLAGES.nom} · {a.ville}, {a.pays}</span>
        {REGLAGES.demo && <span>Site de démonstration, non officiel</span>}
      </div>
      {CREDITS.length > 0 && (
        <details className="large credits">
          <summary>Crédits photos</summary>
          <p>Photos provisoires sous licence libre :{" "}
            {CREDITS.map((c, i) => (
              <span key={c.fichier}>{i > 0 && " · "}<a href={c.lien} target="_blank" rel="noopener noreferrer">{c.titre}</a>{c.auteur && `, ${c.auteur}`} ({c.licence})</span>
            ))}
          </p>
        </details>
      )}
    </footer>
  );
}
