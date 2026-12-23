# Site Groupe CO.M.ES (maquette de démonstration)

> **Maquette non officielle**, préparée pour être présentée à Groupe CO.M.ES (Bamako, Mali).
> Les photos sont provisoires (licences libres, crédits en bas du site).
> Tant que `demo: true`, le site affiche un bandeau et **Google ne l'indexe pas**.

Site en **Next.js + TypeScript** : accueil animé, deux espaces (Particuliers / Professionnels),
catalogue filtrable, recherche, fiches produit, « Ma liste » envoyée sur WhatsApp,
formulaire de devis (WhatsApp ou e-mail), pages Le groupe et Contact, référencement complet
(titres, descriptions, données structurées Google, sitemap, robots).

## Modifier le contenu

**Tout le contenu est dans un seul fichier : [`src/data/site.ts`](src/data/site.ts).**

- `REGLAGES` : nom, téléphone, WhatsApp, e-mail, adresse, horaires, Facebook, mode démo.
- `CATEGORIES` : les rayons (particuliers ou professionnels).
- `PRODUITS` : ajouter un produit = copier un bloc `{ id, nom, categorie, … }` et changer les valeurs.
- `UNE` : les grandes photos qui défilent sur l'accueil.
- `REALISATIONS` : les références de l'espace professionnels.

Photos : déposez-les dans `public/images/` puis indiquez leur chemin dans `site.ts`
(par exemple `"/images/produits/chambre-elegance.jpg"`).

**Couleurs** : en haut de [`src/app/globals.css`](src/app/globals.css) (`--bleu`, `--or`…).
**Logo** : remplacer `public/images/logo/logo.svg` (ou mettre un `logo.png` et changer le chemin dans `EnTete.tsx` et `PiedDePage.tsx`).

## Lancer en local

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:3000

## Mettre en ligne (Vercel)

Importer ce dépôt sur vercel.com (New Project → Import Git Repository), sans réglage particulier.

## Le jour du lancement officiel

1. Dans `src/data/site.ts`, passer `demo: false` (le bandeau disparaît, Google peut indexer).
2. Brancher le nom de domaine sur Vercel et définir `NEXT_PUBLIC_SITE_URL` (ex. `https://www.groupecomes.com`).
3. Remplacer les photos provisoires par les vraies photos de l'entreprise, et vérifier les infos marquées « à confirmer ».
