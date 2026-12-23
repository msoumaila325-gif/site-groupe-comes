import Link from "next/link";
import { ATOUTS, CATEGORIES, PRODUITS, REGLAGES, categoriesDe, produitsDe } from "@/data/site";
import Diaporama from "@/components/Diaporama";
import CarteProduit from "@/components/CarteProduit";
import Photo from "@/components/Photo";
import Question from "@/components/Question";
import { ICONES_CATEGORIE, IcoFacebook, IcoFleche } from "@/components/Icones";

export default function Accueil() {
  return (
    <>
      <h1 className="cache">{REGLAGES.nom}, finitions, ameublement et énergie à Bamako</h1>
      <Diaporama />

      <section className="large portes" aria-label="Choisissez votre espace">
        <Link href="/particuliers" className="porte" data-entree>
          <Photo src="/images/web/chambre-1.jpg" alt="" sizes="(max-width: 900px) 100vw, 50vw" />
          <div><p className="sur">Particuliers</p><h2>J&apos;aménage ma maison</h2><p>Chambres, salons, carrelage et finitions. Prix sur WhatsApp, à voir au showroom.</p><span className="btn btn-ocre">Entrer<IcoFleche className="ico" /></span></div>
        </Link>
        <Link href="/professionnels" className="porte pro" data-entree>
          <Photo src="/images/web/transfo-1.jpg" alt="" sizes="(max-width: 900px) 100vw, 50vw" />
          <div><p className="sur">Professionnels et institutions</p><h2>J&apos;équipe un projet</h2><p>Transformateurs, sécurité incendie, mobilier de bureau et fournitures de chantier. Devis rapide.</p><span className="btn btn-ocre">Entrer<IcoFleche className="ico" /></span></div>
        </Link>
      </section>

      <section className="atouts"><ul className="large">
        {ATOUTS.map((a) => <li key={a.titre} data-entree><b>{a.titre}</b><span>{a.texte}</span></li>)}
      </ul></section>

      <section className="large bande">
        <div className="tete" data-entree><div><p className="sur">Nos rayons</p><h2>Tout pour la maison, le bâtiment et l&apos;énergie</h2></div>
          <Link className="lien-fin" href="/catalogue">Tout le catalogue<IcoFleche className="ico" /></Link></div>
        <div className="rayons">
          {[...categoriesDe("particuliers"), ...categoriesDe("professionnels")].map((c) => {
            const I = ICONES_CATEGORIE[c.id];
            return (
              <Link key={c.id} href={`/catalogue/${c.id}`} className="rayon-carte" data-entree>
                <Photo src={c.image} alt="" sizes="(max-width: 600px) 50vw, 25vw" />
                <span className="rayon-nom">{I && <I className="ico" />}{c.nom}<small>{produitsDe(c.id).length} produits</small></span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="large bande">
        <div className="tete" data-entree><div><p className="sur">Nouveautés</p><h2>Les derniers arrivages</h2></div>
          <Link className="lien-fin" href="/catalogue">Voir tout<IcoFleche className="ico" /></Link></div>
        <div className="grille">{PRODUITS.filter((p) => p.nouveau).map((p) => <CarteProduit key={p.id} p={p} />)}</div>
      </section>

      <section className="energie">
        <Photo src="/images/web/transfo-1.jpg" alt="Transformateur électrique" sizes="100vw" />
        <div className="large energie-texte" data-entree>
          <p className="sur">Énergie et réseaux électriques</p>
          <h2>Représentant de TEK Transformator au Mali</h2>
          <p>Transformateurs de distribution, cellules, tableaux et câbles pour les sociétés d&apos;électricité, l&apos;industrie et les grands bâtiments. Documentation technique fournie pour vos dossiers d&apos;appel d&apos;offres.</p>
          <div className="actions"><Link className="btn btn-ocre" href="/catalogue/energie">Voir l&apos;énergie<IcoFleche className="ico" /></Link><Link className="btn btn-clair" href="/professionnels#devis">Demander un devis</Link></div>
        </div>
      </section>

      <section className="large showroom bande">
        <div className="showroom-photo" data-entree><Photo src="/images/web/showroom.jpg" alt="Showroom de meubles" sizes="(max-width: 900px) 100vw, 50vw" /></div>
        <div data-entree>
          <p className="sur">Le showroom</p>
          <h2>Venez voir et toucher avant d&apos;acheter</h2>
          <p>Nos ensembles sont exposés dans notre immeuble de {REGLAGES.adresse.ligne2}, à {REGLAGES.adresse.ville}.</p>
          <ol className="etapes">
            <li><b>1</b>Repérez un produit ici ou sur notre page Facebook.</li>
            <li><b>2</b>Touchez le cœur pour le garder dans votre liste.</li>
            <li><b>3</b>Envoyez la liste sur WhatsApp : prix et disponibilité.</li>
            <li><b>4</b>Passez au showroom ou faites-vous livrer.</li>
          </ol>
          <Link className="btn btn-vert" href="/contact">Adresse et horaires<IcoFleche className="ico" /></Link>
        </div>
      </section>

      <section className="chiffres"><div className="large">
        {[[`${REGLAGES.annee - REGLAGES.creation} ans`, "d'activité au Mali"], [`${PRODUITS.length}+`, "produits en catalogue"], [String(CATEGORIES.length), "rayons spécialisés"], [REGLAGES.abonnesFacebook, "abonnés Facebook"]].map(([n, t]) => (
          <div key={t} data-entree><b>{n}</b><span>{t}</span></div>
        ))}
      </div></section>

      <section className="large bande double">
        <div className="facebook" data-entree>
          <IcoFacebook className="ico-fb" />
          <h2>Nos arrivages, chaque semaine sur Facebook</h2>
          <p>Plus de {REGLAGES.abonnesFacebook} personnes suivent nos nouveautés en vidéo.</p>
          <a className="btn btn-vert" href={REGLAGES.facebook} target="_blank" rel="noopener noreferrer">Voir la page Facebook</a>
        </div>
        <div className="parler" data-entree>
          <h2>Une question&nbsp;?</h2>
          <p>Écrivez-la ici : elle s&apos;ouvre directement dans WhatsApp.</p>
          <Question />
        </div>
      </section>
    </>
  );
}
