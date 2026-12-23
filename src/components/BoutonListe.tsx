"use client";
import { useSelection } from "./Selection";
import { IcoCoeur } from "./Icones";

export default function BoutonListe({ id }: { id: string }) {
  const { contient, basculer } = useSelection();
  const oui = contient(id);
  return (
    <button className={`btn btn-contour ${oui ? "choisi" : ""}`} aria-pressed={oui} onClick={() => basculer(id)}>
      <IcoCoeur className="ico" />{oui ? "Dans ma liste" : "Ajouter à ma liste"}
    </button>
  );
}
