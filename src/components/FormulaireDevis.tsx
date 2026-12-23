"use client";
import { useState } from "react";
import { REGLAGES, categoriesDe } from "@/data/site";
import { lienWhatsapp } from "@/lib/whatsapp";
import { IcoMail, IcoWhatsapp } from "./Icones";

/** Le formulaire prépare la demande et l'ouvre dans WhatsApp ou dans la messagerie : aucun serveur nécessaire. */
export default function FormulaireDevis() {
  const [f, setF] = useState({ nom: "", societe: "", tel: "", domaine: categoriesDe("professionnels")[0].nom, besoin: "" });
  const maj = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  const texte = `Demande de devis – ${f.domaine}\nNom : ${f.nom}\nSociété : ${f.societe || "-"}\nTéléphone : ${f.tel}\n\nBesoin :\n${f.besoin}`;
  const pret = f.nom.trim() && f.tel.trim() && f.besoin.trim();

  return (
    <form className="formulaire" onSubmit={(e) => { e.preventDefault(); if (pret) window.open(lienWhatsapp(texte), "_blank", "noopener"); }}>
      <div><label htmlFor="d-nom">Nom et prénom *</label><input id="d-nom" required value={f.nom} onChange={maj("nom")} placeholder="Ex. Aminata Traoré" /></div>
      <div><label htmlFor="d-soc">Entreprise ou institution</label><input id="d-soc" value={f.societe} onChange={maj("societe")} placeholder="Ex. Société XYZ" /></div>
      <div><label htmlFor="d-tel">Téléphone *</label><input id="d-tel" type="tel" required value={f.tel} onChange={maj("tel")} placeholder="+223 …" /></div>
      <div><label htmlFor="d-dom">Domaine</label>
        <select id="d-dom" value={f.domaine} onChange={maj("domaine")}>
          {categoriesDe("professionnels").map((c) => <option key={c.id}>{c.nom}</option>)}<option>Autre</option>
        </select></div>
      <div className="plein"><label htmlFor="d-besoin">Votre besoin *</label>
        <textarea id="d-besoin" required value={f.besoin} onChange={maj("besoin")} placeholder="Matériel, quantités, lieu de livraison, délai…" /></div>
      <div className="plein actions">
        <button className="btn btn-wa" type="submit" disabled={!pret}><IcoWhatsapp className="ico" />Envoyer sur WhatsApp</button>
        <a className={`btn btn-contour ${pret ? "" : "inactif"}`} aria-disabled={!pret}
          href={pret ? `mailto:${REGLAGES.email}?subject=${encodeURIComponent(`Demande de devis – ${f.domaine}`)}&body=${encodeURIComponent(texte)}` : undefined}>
          <IcoMail className="ico" />Envoyer par e-mail
        </a>
      </div>
    </form>
  );
}
