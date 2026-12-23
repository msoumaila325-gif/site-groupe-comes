"use client";
import Image from "next/image";
import { useState } from "react";

/** Photo qui remplit son cadre. Si le fichier manque, un fond neutre s'affiche à la place. */
export default function Photo({ src, alt, sizes = "100vw", priority = false, className = "" }: {
  src: string; alt: string; sizes?: string; priority?: boolean; className?: string;
}) {
  const [erreur, setErreur] = useState(false);
  return (
    <span className={`photo ${className}`}>
      {erreur ? <span className="photo-vide" aria-hidden="true">Photo à venir</span> : (
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} onError={() => setErreur(true)} />
      )}
    </span>
  );
}
