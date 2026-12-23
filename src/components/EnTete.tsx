"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { CATEGORIES, PRODUITS, REGLAGES, categorie, categoriesDe } from "@/data/site";
import { useSelection } from "./Selection";
import { IcoCoeur, IcoCroix, IcoLoupe, IcoMenu, IcoWhatsapp } from "./Icones";
import { lienWhatsapp, messageQuestion } from "@/lib/whatsapp";

const simple = (t: string) => t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

export default function EnTete() {
  const chemin = usePathname();
  const { ids } = useSelection();
  const [menu, setMenu] = useState(false);
  const [cherche, setCherche] = useState(false);
  const [q, setQ] = useState("");
  const champ = useRef<HTMLInputElement>(null);

  // Ferme tout quand on change de page.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- réaction à la navigation
    setMenu(false); setCherche(false); setQ("");
  }, [chemin]);
  useEffect(() => { if (cherche) champ.current?.focus(); }, [cherche]);
  useEffect(() => {
    const echap = (e: KeyboardEvent) => { if (e.key === "Escape") { setMenu(false); setCherche(false); } };
    addEventListener("keydown", echap); return () => removeEventListener("keydown", echap);
  }, []);

  const trouves = useMemo(() => {
    const mots = simple(q).split(/\s+/).filter((m) => m.length > 1).map((m) => m.replace(/s$/, ""));
    if (!mots.length) return [];
    return PRODUITS.filter((p) => {
      const texte = simple([p.nom, p.resume, p.marque, categorie(p.categorie)?.nom].join(" "));
      return mots.every((m) => texte.includes(m));
    }).slice(0, 6);
  }, [q]);

  const actif = (href: string) => (href === "/" ? chemin === "/" : chemin.startsWith(href)) ? "page" : undefined;

  return (
    <header className="entete">
      <div className="large barre">
        <Link href="/" className="marque" aria-label={`${REGLAGES.nom}, accueil`}>
          <Image src="/images/logo/embleme.png" alt="" width={84} height={50} priority />
          <span><b>{REGLAGES.nom}</b><small>{REGLAGES.nomLong}</small></span>
        </Link>

        <nav id="menu" className={`nav ${menu ? "ouvert" : ""}`} aria-label="Menu principal">
          <Link href="/" aria-current={actif("/")}>Accueil</Link>
          {(["particuliers", "professionnels"] as const).map((e) => (
            <div className="rayon" key={e}>
              <Link href={`/${e}`} aria-current={actif(`/${e}`)}>{e === "particuliers" ? "Particuliers" : "Professionnels"}</Link>
              <div className="sous-menu">
                {categoriesDe(e).map((c) => <Link key={c.id} href={`/catalogue/${c.id}`}>{c.nom}</Link>)}
              </div>
            </div>
          ))}
          <Link href="/catalogue" aria-current={actif("/catalogue")}>Catalogue</Link>
          <Link href="/groupe" aria-current={actif("/groupe")}>Le groupe</Link>
          <Link href="/contact" aria-current={actif("/contact")}>Contact</Link>
          <a className="btn btn-wa nav-wa" href={lienWhatsapp(messageQuestion(""))} target="_blank" rel="noopener noreferrer">
            <IcoWhatsapp className="ico" />WhatsApp
          </a>
        </nav>

        <div className="outils">
          <button className="rond" aria-label="Rechercher" aria-expanded={cherche} onClick={() => setCherche(!cherche)}><IcoLoupe className="ico" /></button>
          <Link className="rond compteur" href="/selection" aria-label={`Ma liste, ${ids.length} produit${ids.length > 1 ? "s" : ""}`}>
            <IcoCoeur className="ico" />{ids.length > 0 && <b>{ids.length}</b>}
          </Link>
          <button className="rond burger" aria-label="Menu" aria-expanded={menu} aria-controls="menu" onClick={() => setMenu(!menu)}>
            {menu ? <IcoCroix className="ico" /> : <IcoMenu className="ico" />}
          </button>
        </div>
      </div>

      {cherche && (
        <div className="recherche" role="search">
          <div className="large">
            <label className="cache" htmlFor="q">Rechercher un produit</label>
            <input id="q" ref={champ} type="search" value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off"
              placeholder={`Un lit, du carrelage, un transformateur… (${PRODUITS.length} produits, ${CATEGORIES.length} rayons)`} />
            <div className="trouves" aria-live="polite">
              {trouves.map((p) => (
                <Link key={p.id} href={`/produit/${p.id}`}>
                  <Image src={p.images[0]} alt="" width={64} height={48} />
                  <span><b>{p.nom}</b><small>{categorie(p.categorie)?.nom}</small></span>
                </Link>
              ))}
              {q.trim().length > 1 && !trouves.length && <p>Aucun produit trouvé. Demandez-nous sur WhatsApp, nous avons d&apos;autres références.</p>}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
