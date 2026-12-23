import Link from "next/link";
export default function Introuvable() {
  return (
    <div className="large page-simple vide">
      <h1>Page introuvable</h1>
      <p>Cette page n&apos;existe pas ou a été déplacée.</p>
      <Link className="btn btn-ocre" href="/">Retour à l&apos;accueil</Link>
    </div>
  );
}
