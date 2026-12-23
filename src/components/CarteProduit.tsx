"use client";
import Link from "next/link";
import { categorie, type Produit } from "@/data/site";
import { lienWhatsapp, messageProduit } from "@/lib/whatsapp";
import { useSelection } from "./Selection";
import Photo from "./Photo";
import { IcoCoeur } from "./Icones";

export default function CarteProduit({ p }: { p: Produit }) {
  const { contient, basculer } = useSelection();
  const choisi = contient(p.id);
  return (
    <article className="carte" data-entree>
      <Link href={`/produit/${p.id}`} className="carte-vue" tabIndex={-1} aria-hidden="true">
        <Photo src={p.images[0]} alt="" sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 25vw" className="un" />
        {p.images[1] && <Photo src={p.images[1]} alt="" sizes="(max-width: 600px) 100vw, 25vw" className="deux" />}
      </Link>
      {p.nouveau && <span className="badge-nouveau">Nouveau</span>}
      <button className="coeur" aria-pressed={choisi} onClick={() => basculer(p.id)}
        aria-label={choisi ? `Retirer ${p.nom} de ma liste` : `Ajouter ${p.nom} à ma liste`}>
        <IcoCoeur className="ico" />
      </button>
      <div className="carte-corps">
        <p className="carte-cat">{categorie(p.categorie)?.nom}</p>
        <h3><Link href={`/produit/${p.id}`}>{p.nom}</Link></h3>
        <p className="carte-resume">{p.resume}</p>
        <a className="lien-wa" href={lienWhatsapp(messageProduit(p.id))} target="_blank" rel="noopener noreferrer">
          Demander le prix
        </a>
      </div>
    </article>
  );
}
