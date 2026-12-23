"use client";
import { useState } from "react";
import { lienWhatsapp, messageQuestion } from "@/lib/whatsapp";
import { IcoWhatsapp } from "./Icones";

export default function Question() {
  const [t, setT] = useState("");
  return (
    <form className="question" onSubmit={(e) => { e.preventDefault(); window.open(lienWhatsapp(messageQuestion(t)), "_blank", "noopener"); }}>
      <label className="cache" htmlFor="question">Votre question</label>
      <input id="question" value={t} onChange={(e) => setT(e.target.value)} placeholder="Votre question : un prix, un délai, une couleur…" autoComplete="off" />
      <button className="btn btn-wa" type="submit"><IcoWhatsapp className="ico" />Écrire sur WhatsApp</button>
    </form>
  );
}
