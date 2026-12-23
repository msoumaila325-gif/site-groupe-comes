"use client";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { produit } from "@/data/site";

type Ctx = { ids: string[]; basculer: (id: string) => void; retirer: (id: string) => void; vider: () => void; contient: (id: string) => boolean; message: string };
const SelectionCtx = createContext<Ctx | null>(null);
const CLE = "comes-selection";

/** La liste du visiteur reste dans son navigateur, même après fermeture. */
export function SelectionProvider({ children }: { children: React.ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    try {
      const lus = JSON.parse(localStorage.getItem(CLE) ?? "[]") as string[];
      // eslint-disable-next-line react-hooks/set-state-in-effect -- lecture unique du stockage du navigateur
      setIds(lus.filter((id) => produit(id)));
    } catch {}
  }, []);

  const ecrire = (liste: string[]) => {
    setIds(liste);
    try { localStorage.setItem(CLE, JSON.stringify(liste)); } catch {}
  };

  const basculer = useCallback((id: string) => {
    setIds((avant) => {
      const ajout = !avant.includes(id);
      const liste = ajout ? [...avant, id] : avant.filter((x) => x !== id);
      try { localStorage.setItem(CLE, JSON.stringify(liste)); } catch {}
      setMessage(ajout ? `${produit(id)?.nom} ajouté à votre liste` : `${produit(id)?.nom} retiré de votre liste`);
      return liste;
    });
  }, []);

  useEffect(() => {
    if (!message) return;
    const t = setTimeout(() => setMessage(""), 3500);
    return () => clearTimeout(t);
  }, [message]);

  return (
    <SelectionCtx.Provider value={{
      ids, basculer, message,
      retirer: (id) => ecrire(ids.filter((x) => x !== id)),
      vider: () => ecrire([]),
      contient: (id) => ids.includes(id),
    }}>
      {children}
      <div className={`annonce ${message ? "vu" : ""}`} role="status" aria-live="polite">
        {message}{message.includes("ajouté") && <> · <a href="/selection">Voir ma liste</a></>}
      </div>
    </SelectionCtx.Provider>
  );
}

export function useSelection() {
  const c = useContext(SelectionCtx);
  if (!c) throw new Error("useSelection hors du SelectionProvider");
  return c;
}
