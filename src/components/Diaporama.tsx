"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { UNE } from "@/data/site";
import Photo from "./Photo";
import { IcoDroite, IcoFleche, IcoGauche } from "./Icones";

const DUREE = 6500;

export default function Diaporama() {
  const [i, setI] = useState(0);
  const [pause, setPause] = useState(false);
  useEffect(() => {
    if (pause || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setI((n) => (n + 1) % UNE.length), DUREE);
    return () => clearTimeout(t);
  }, [i, pause]);
  const aller = (pas: number) => setI((n) => (n + pas + UNE.length) % UNE.length);

  return (
    <section className={`diaporama ${pause ? "en-pause" : ""}`} aria-roledescription="carrousel" aria-label="À la une"
      onMouseEnter={() => setPause(true)} onMouseLeave={() => setPause(false)}>
      {UNE.map((u, n) => (
        <div key={u.image} className={`plan ${n === i ? "actif" : ""}`} aria-hidden={n !== i}>
          <Photo src={u.image} alt={u.titre} priority={n === 0} />
          <div className="plan-voile" />
          <div className="large plan-texte">
            <p className="sur">{u.sur}</p>
            <h2>{u.titre}</h2>
            <p>{u.texte}</p>
            <Link className="btn btn-ocre" href={u.lien} tabIndex={n === i ? 0 : -1}>{u.bouton}<IcoFleche className="ico" /></Link>
          </div>
        </div>
      ))}
      <div className="large reperes">
        <div className="points">
          {UNE.map((u, n) => (
            <button key={u.image} aria-label={`Photo ${n + 1}`} aria-current={n === i} onClick={() => setI(n)}>
              <span>{String(n + 1).padStart(2, "0")}</span><i style={{ animationDuration: `${DUREE}ms` }} />
            </button>
          ))}
        </div>
        <div className="fleches">
          <button className="rond" aria-label="Photo précédente" onClick={() => aller(-1)}><IcoGauche className="ico" /></button>
          <button className="rond" aria-label="Photo suivante" onClick={() => aller(1)}><IcoDroite className="ico" /></button>
        </div>
      </div>
    </section>
  );
}
