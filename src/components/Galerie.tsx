"use client";
import { useState } from "react";
import Photo from "./Photo";

export default function Galerie({ images, nom }: { images: string[]; nom: string }) {
  const [i, setI] = useState(0);
  return (
    <div className="galerie">
      <div className="galerie-grande">
        <Photo key={images[i]} src={images[i]} alt={`${nom}, photo ${i + 1}`} priority sizes="(max-width: 900px) 100vw, 55vw" />
      </div>
      {images.length > 1 && (
        <div className="vignettes">
          {images.map((src, n) => (
            <button key={src} aria-pressed={n === i} aria-label={`Photo ${n + 1}`} onClick={() => setI(n)}>
              <Photo src={src} alt="" sizes="120px" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
