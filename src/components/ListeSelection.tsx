"use client";
import Link from "next/link";
import { produit } from "@/data/site";
import { messageListe } from "@/lib/whatsapp";
import { useSelection } from "./Selection";
import Photo from "./Photo";
import BoutonWhatsapp from "./BoutonWhatsapp";

export default function ListeSelection() {
  const { ids, retirer, vider } = useSelection();
  if (!ids.length) return (
    <div className="vide"><h2>Votre liste est vide</h2><p>Touchez le cœur d&apos;un produit pour l&apos;ajouter ici, puis envoyez la liste sur WhatsApp en une fois.</p>
      <Link className="btn btn-ocre" href="/catalogue">Voir le catalogue</Link></div>
  );
  return (
    <div className="choisis">
      <ul>
        {ids.map((id) => { const p = produit(id)!; return (
          <li key={id}>
            <Link href={`/produit/${id}`} className="mini"><Photo src={p.images[0]} alt="" sizes="140px" /></Link>
            <div><h3><Link href={`/produit/${id}`}>{p.nom}</Link></h3><p>{p.resume}</p></div>
            <button className="lien" onClick={() => retirer(id)}>Retirer</button>
          </li>
        ); })}
      </ul>
      <aside className="resume">
        <h2>{ids.length} produit{ids.length > 1 ? "s" : ""}</h2>
        <p>WhatsApp s&apos;ouvre avec votre liste déjà écrite. Nous vous répondons avec les prix et la disponibilité.</p>
        <BoutonWhatsapp message={messageListe(ids)}>Envoyer ma liste</BoutonWhatsapp>
        <button className="lien" onClick={vider}>Vider la liste</button>
      </aside>
    </div>
  );
}
