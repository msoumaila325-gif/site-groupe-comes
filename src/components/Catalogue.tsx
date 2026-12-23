"use client";
import { useState } from "react";
import { CATEGORIES, PRODUITS, type Espace } from "@/data/site";
import CarteProduit from "./CarteProduit";

const simple = (t: string) => t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

/** Liste de produits filtrable par espace, rayon et mot-clé. */
export default function Catalogue({ depart }: { depart?: string }) {
  const [espace, setEspace] = useState<Espace | "tous">(() => CATEGORIES.find((c) => c.id === depart)?.espace ?? "tous");
  const [rayons, setRayons] = useState<string[]>(depart ? [depart] : []);
  const [q, setQ] = useState("");

  const visibles = CATEGORIES.filter((c) => espace === "tous" || c.espace === espace);
  const mots = simple(q).split(/\s+/).filter(Boolean);
  const liste = PRODUITS.filter((p) => {
    const c = CATEGORIES.find((x) => x.id === p.categorie)!;
    if (espace !== "tous" && c.espace !== espace) return false;
    if (rayons.length && !rayons.includes(p.categorie)) return false;
    const texte = simple(`${p.nom} ${p.resume} ${p.marque ?? ""} ${c.nom}`);
    return mots.every((m) => texte.includes(m));
  });

  const basculer = (id: string) => setRayons((r) => (r.includes(id) ? r.filter((x) => x !== id) : [...r, id]));

  return (
    <div className="large catalogue">
      <aside className="filtres" aria-label="Filtres">
        <label className="cache" htmlFor="filtre-q">Mot-clé</label>
        <input id="filtre-q" type="search" placeholder="Mot-clé…" value={q} onChange={(e) => setQ(e.target.value)} />
        <fieldset>
          <legend>Espace</legend>
          <div className="pastilles">
            {(["tous", "particuliers", "professionnels"] as const).map((e) => (
              <button key={e} type="button" aria-pressed={espace === e} onClick={() => { setEspace(e); setRayons([]); }}>
                {e === "tous" ? "Tout" : e === "particuliers" ? "Particuliers" : "Professionnels"}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>Rayon</legend>
          {visibles.map((c) => (
            <label className="coche" key={c.id}>
              <input type="checkbox" checked={rayons.includes(c.id)} onChange={() => basculer(c.id)} />
              {c.nom}<small>{PRODUITS.filter((p) => p.categorie === c.id).length}</small>
            </label>
          ))}
        </fieldset>
        {(rayons.length > 0 || q || espace !== "tous") && (
          <button type="button" className="lien" onClick={() => { setRayons([]); setQ(""); setEspace("tous"); }}>Effacer les filtres</button>
        )}
      </aside>
      <div>
        <p className="nb" aria-live="polite">{liste.length} produit{liste.length > 1 ? "s" : ""}</p>
        {liste.length ? (
          <div className="grille">{liste.map((p) => <CarteProduit key={p.id} p={p} />)}</div>
        ) : (
          <div className="vide"><h2>Aucun produit ne correspond</h2><p>Enlevez un filtre, ou demandez-nous sur WhatsApp : nous avons d&apos;autres références en stock.</p></div>
        )}
      </div>
    </div>
  );
}
