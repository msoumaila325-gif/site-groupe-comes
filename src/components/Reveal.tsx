"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Fait apparaître en douceur les blocs marqués data-entree quand on les atteint. */
export default function Reveal() {
  const chemin = usePathname();
  useEffect(() => {
    const blocs = document.querySelectorAll<HTMLElement>("[data-entree]:not(.vu)");
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      blocs.forEach((b) => b.classList.add("vu"));
      return;
    }
    const obs = new IntersectionObserver((entrees) => {
      for (const e of entrees) if (e.isIntersecting) { e.target.classList.add("vu"); obs.unobserve(e.target); }
    }, { rootMargin: "0px 0px -8% 0px" });
    blocs.forEach((b) => obs.observe(b));
    return () => obs.disconnect();
  }, [chemin]);
  return null;
}
