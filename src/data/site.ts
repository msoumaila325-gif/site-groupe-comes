/* ------------------------------------------------------------------
   TOUT LE CONTENU DU SITE EST ICI.
   Pour changer un numéro, un texte, une photo ou ajouter un produit,
   il suffit de modifier ce fichier : les pages se mettent à jour seules.

   Photos : déposez-les dans public/images/ puis indiquez leur chemin,
   par exemple "/images/produits/chambre-elegance.jpg".
------------------------------------------------------------------- */

export const REGLAGES = {
  /** true = site de démonstration : bandeau visible et Google n'indexe pas. Passer à false au lancement. */
  demo: true,
  nom: "Groupe CO.M.ES",
  nomLong: "Commerce Malien de l'Espoir",
  slogan: "Finitions, ameublement et énergie, sous un même toit.",
  intro:
    "Importateur et distributeur d'équipements de finition, d'ameublement et d'énergie pour le bâtiment et les réseaux électriques.",
  /** Numéro WhatsApp : indicatif + numéro, chiffres seulement. */
  whatsapp: "22370187373",
  /** Numéro WhatsApp affiché. */
  whatsappAffiche: "+223 70 18 73 73",
  telephone: "+223 70 18 76 76",
  telephonesFixes: ["+223 20 22 32 45", "+223 20 22 32 86"],
  email: "info@groupecomes.com",
  adresse: {
    ligne1: "Immeuble Groupe CO.M.ES, Rue 360, Porte 706",
    ligne2: "Hamdallaye ACI 2000",
    ville: "Bamako",
    pays: "Mali",
  },
  horaires: "Lundi au samedi, 8 h – 18 h (à confirmer)",
  facebook: "https://www.facebook.com/p/Groupe-COMES-100057176300937/",
  abonnesFacebook: "19 000",
  creation: 1992,
  /** Année affichée (copyright, années d'activité). */
  annee: 2026,
  pdg: "Abdoulaye Alidji Maïga",
  /** Adresse du site une fois en ligne (sert au référencement). */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.groupecomes.com",
  carte:
    "https://www.openstreetmap.org/export/embed.html?bbox=-8.0300%2C12.6250%2C-7.9950%2C12.6450&layer=mapnik",
};

export type Espace = "particuliers" | "professionnels";

export type Categorie = {
  id: string;
  nom: string;
  espace: Espace;
  description: string;
  image: string;
};

export type Produit = {
  id: string;
  nom: string;
  categorie: string;
  resume: string;
  description: string;
  details: string[];
  images: string[];
  nouveau?: boolean;
  marque?: string;
};

const img = (nom: string) => `/images/web/${nom}.jpg`;

export const CATEGORIES: Categorie[] = [
  { id: "chambres", nom: "Chambres à coucher", espace: "particuliers", image: img("chambre-1"),
    description: "Ensembles complets : lit, chevets, armoire et coiffeuse assortis." },
  { id: "salons", nom: "Salons", espace: "particuliers", image: img("salon-1"),
    description: "Canapés, fauteuils et tables basses pour recevoir." },
  { id: "carrelage", nom: "Carrelage", espace: "particuliers", image: img("carrelage-1"),
    description: "Sol et mur, intérieur et extérieur, grands formats et effets marbre." },
  { id: "finitions", nom: "Finitions et sanitaires", espace: "particuliers", image: img("sanitaires"),
    description: "Tout ce qu'il faut pour terminer une maison." },
  { id: "energie", nom: "Énergie et réseaux", espace: "professionnels", image: img("transfo-1"),
    description: "Transformateurs de distribution et matériel pour les réseaux électriques." },
  { id: "incendie", nom: "Sécurité incendie", espace: "professionnels", image: img("incendie-1"),
    description: "Extincteurs, détection et robinets d'incendie armés." },
  { id: "mobilier-bureau", nom: "Mobilier de bureau", espace: "professionnels", image: img("hero-bureau"),
    description: "Mobilier importé de Turquie pour bureaux, salles de réunion et accueils." },
  { id: "chantiers", nom: "Fournitures de chantier", espace: "professionnels", image: img("chantier-2"),
    description: "Carrelage et finitions en volume pour les projets publics et privés." },
];

export const PRODUITS: Produit[] = [
  // ---------- Particuliers ----------
  { id: "chambre-elegance", nom: "Ensemble chambre Élégance", categorie: "chambres", nouveau: true,
    resume: "Lit 2 places, 2 chevets, armoire et coiffeuse.",
    description: "Une chambre qui allie charme, élégance et harmonie. L'ensemble complet est livré et monté chez vous à Bamako.",
    details: ["Lit 2 places 160 × 200 cm", "2 chevets à tiroirs", "Armoire 4 portes", "Coiffeuse avec miroir"],
    images: [img("chambre-1"), img("hero-chambre"), img("chambre-3")] },
  { id: "chambre-harmonie", nom: "Ensemble chambre Harmonie", categorie: "chambres",
    resume: "Tête de lit capitonnée, lignes modernes.",
    description: "Un ensemble aux tons doux pour une chambre calme et reposante.",
    details: ["Lit 2 places avec tête capitonnée", "2 chevets", "Commode 6 tiroirs"],
    images: [img("chambre-2"), img("chambre-1")] },
  { id: "coiffeuse-classique", nom: "Coiffeuse Classique", categorie: "chambres",
    resume: "Coiffeuse avec miroir et tabouret.",
    description: "Une coiffeuse au style classique pour compléter la chambre.",
    details: ["Miroir", "Tiroirs de rangement", "Tabouret assorti"],
    images: [img("coiffeuse"), img("chambre-3")] },
  { id: "salon-prestige", nom: "Salon Prestige", categorie: "salons", nouveau: true,
    resume: "Canapé 3 places et 2 fauteuils assortis.",
    description: "Un salon confortable et chaleureux pour recevoir la famille et les amis.",
    details: ["Canapé 3 places", "2 fauteuils", "Plusieurs coloris disponibles"],
    images: [img("salon-1"), img("salon-3")] },
  { id: "fauteuil-detente", nom: "Fauteuil Détente", categorie: "salons",
    resume: "Fauteuil d'appoint, assise profonde.",
    description: "Le fauteuil qui complète un salon ou une chambre.",
    details: ["Assise profonde", "Pieds en bois"], images: [img("salon-2")] },
  { id: "table-basse", nom: "Table basse Séjour", categorie: "salons",
    resume: "Plateau bois, rangement sous plateau.",
    description: "Une table basse pratique et élégante pour le séjour.",
    details: ["Plateau bois", "Tablette de rangement"], images: [img("salon-3")] },
  { id: "carrelage-marbre", nom: "Carrelage effet marbre", categorie: "carrelage", nouveau: true,
    resume: "Grand format, finition brillante.",
    description: "L'élégance du marbre au prix du carrelage, pour les salons et les halls.",
    details: ["Formats 60 × 60 et 60 × 120 cm", "Finition poli brillant", "Usage intérieur"],
    images: [img("carrelage-1"), img("hero-carrelage")] },
  { id: "faience-murale", nom: "Faïence murale", categorie: "carrelage",
    resume: "Pour salles de bain et cuisines.",
    description: "Des carreaux muraux faciles à entretenir, en plusieurs teintes.",
    details: ["Format 30 × 60 cm", "Plusieurs teintes"], images: [img("carrelage-2")] },
  { id: "gres-cerame", nom: "Grès cérame", categorie: "carrelage",
    resume: "Très résistant, intérieur et extérieur.",
    description: "Le carrelage robuste pour les terrasses, les cours et les zones de passage.",
    details: ["Résistant au trafic intense", "Antidérapant disponible"], images: [img("carrelage-3")] },
  { id: "sanitaires", nom: "Lavabos et robinetterie", categorie: "finitions",
    resume: "Lavabos, vasques, mitigeurs.",
    description: "Les équipements pour finir une salle de bain proprement.",
    details: ["Lavabos et vasques", "Mitigeurs et robinets"], images: [img("sanitaires")] },

  // ---------- Professionnels ----------
  { id: "transfo-distribution", nom: "Transformateur de distribution TEK", categorie: "energie", nouveau: true,
    marque: "TEK Transformator",
    resume: "Transformateurs immergés pour les réseaux de distribution.",
    description: "Groupe CO.M.ES représente TEK Transformator au Mali (à confirmer). Puissances et tensions selon votre cahier des charges.",
    details: ["Transformateurs immergés dans l'huile", "Puissances selon le projet", "Documentation technique pour vos dossiers"],
    images: [img("transfo-1"), img("transfo-3")] },
  { id: "transfo-poteau", nom: "Transformateur sur poteau", categorie: "energie", marque: "TEK Transformator",
    resume: "Pour l'électrification des quartiers et des zones rurales.",
    description: "Une solution compacte pour les réseaux aériens.",
    details: ["Montage sur poteau", "Faible entretien"], images: [img("transfo-2")] },
  { id: "transfo-puissance", nom: "Transformateur de puissance", categorie: "energie",
    resume: "Pour les postes sources et l'industrie.",
    description: "Des transformateurs de forte puissance pour les postes et les sites industriels.",
    details: ["Forte puissance", "Sur cahier des charges"], images: [img("transfo-3"), img("hero-energie")] },
  { id: "tableaux-electriques", nom: "Cellules et tableaux électriques", categorie: "energie",
    resume: "Distribution et protection.",
    description: "Le matériel pour distribuer et protéger l'énergie dans les bâtiments.",
    details: ["Cellules moyenne tension", "Tableaux basse tension"], images: [img("electrique-1")] },
  { id: "cables", nom: "Câbles électriques", categorie: "energie",
    resume: "Câbles pour réseaux et bâtiments.",
    description: "Câbles en touret pour les chantiers et les réseaux.",
    details: ["Basse et moyenne tension", "Livraison en touret"], images: [img("electrique-2")] },
  { id: "extincteurs", nom: "Extincteurs", categorie: "incendie", nouveau: true,
    resume: "Poudre, CO₂ et eau, toutes tailles.",
    description: "Extincteurs pour les bureaux, les magasins, les entrepôts et les véhicules.",
    details: ["Poudre ABC, CO₂, eau", "De 2 à 50 kg", "Pose et signalétique"], images: [img("incendie-1")] },
  { id: "detection", nom: "Détection incendie", categorie: "incendie",
    resume: "Détecteurs de fumée et alarmes.",
    description: "Pour être alerté au plus tôt, de la maison au bâtiment public.",
    details: ["Détecteurs de fumée", "Centrales d'alarme"], images: [img("incendie-2")] },
  { id: "ria", nom: "Robinets d'incendie armés", categorie: "incendie",
    resume: "RIA et dévidoirs pour les grands bâtiments.",
    description: "Équipement fixe de lutte contre l'incendie.",
    details: ["Dévidoirs", "Armoires"], images: [img("incendie-3")] },
  { id: "poste-travail", nom: "Poste de travail", categorie: "mobilier-bureau",
    resume: "Bureau et fauteuil ergonomique.",
    description: "Mobilier de bureau importé de Turquie, solide et élégant.",
    details: ["Bureau avec caisson", "Fauteuil ergonomique"], images: [img("hero-bureau"), img("bureau-pro-2")] },
  { id: "table-reunion", nom: "Table de réunion", categorie: "mobilier-bureau",
    resume: "De 6 à 16 personnes.",
    description: "Des salles de réunion qui font bonne impression.",
    details: ["6 à 16 places", "Passe-câbles"], images: [img("bureau-pro-2")] },
  { id: "banque-accueil", nom: "Banque d'accueil", categorie: "mobilier-bureau",
    resume: "Pour les halls et les réceptions.",
    description: "La première image de votre entreprise.",
    details: ["Sur mesure", "Plusieurs finitions"], images: [img("bureau-pro-3")] },
  { id: "bureau-maison", nom: "Bureau à domicile", categorie: "mobilier-bureau",
    resume: "Compact, pour travailler à la maison.",
    description: "Un bureau simple et solide pour la maison.",
    details: ["Compact", "Tiroir"], images: [img("hero-bureau")] },
  { id: "finitions-volume", nom: "Carrelage et finitions en volume", categorie: "chantiers",
    resume: "Pour les logements, écoles, hôpitaux et bureaux.",
    description: "Approvisionnement des chantiers publics et privés, avec livraison sur site.",
    details: ["Gros volumes", "Livraison sur chantier", "Devis sur bordereau"],
    images: [img("chantier-2"), img("carrelage-1")] },
];

/** Grandes photos qui défilent en haut de l'accueil. */
export const UNE = [
  { image: img("hero-chambre"), sur: "Particuliers", titre: "Des chambres qui allient charme et élégance",
    texte: "Ensembles complets à voir au showroom de Hamdallaye ACI 2000.", lien: "/catalogue/chambres", bouton: "Voir les chambres" },
  { image: img("hero-energie"), sur: "Énergie et réseaux", titre: "Des transformateurs pour les réseaux du Mali",
    texte: "Transformateurs de distribution et matériel électrique pour vos projets.", lien: "/professionnels", bouton: "Espace professionnels" },
  { image: img("hero-bureau"), sur: "Mobilier de bureau", titre: "Des bureaux qui font bonne impression",
    texte: "Mobilier importé de Turquie pour les entreprises et les administrations.", lien: "/catalogue/mobilier-bureau", bouton: "Voir le mobilier" },
  { image: img("hero-carrelage"), sur: "Carrelage et finitions", titre: "Le sol qui change toute la pièce",
    texte: "Grands formats, effets marbre, faïence et grès cérame.", lien: "/catalogue/carrelage", bouton: "Voir le carrelage" },
];

export const REALISATIONS = [
  { image: img("chantier-2"), titre: "Projet immobilier", lieu: "Bamako" },
  { image: img("transfo-2"), titre: "Électrification", lieu: "Mali" },
  { image: img("bureau-pro-2"), titre: "Aménagement de bureaux", lieu: "Bamako" },
  { image: img("hero-energie"), titre: "Poste électrique", lieu: "Mali" },
];

export const ATOUTS = [
  { titre: `Depuis ${REGLAGES.creation}`, texte: "Une entreprise malienne établie" },
  { titre: "Showroom", texte: "À Hamdallaye ACI 2000" },
  { titre: "Import direct", texte: "Turquie et partenaires exclusifs" },
  { titre: "Réponse rapide", texte: "Par WhatsApp ou téléphone" },
];

export const categorie = (id: string) => CATEGORIES.find((c) => c.id === id);
export const produit = (id: string) => PRODUITS.find((p) => p.id === id);
export const produitsDe = (cat: string) => PRODUITS.filter((p) => p.categorie === cat);
export const categoriesDe = (e: Espace) => CATEGORIES.filter((c) => c.espace === e);
export const espaceDe = (p: Produit): Espace => categorie(p.categorie)?.espace ?? "particuliers";
