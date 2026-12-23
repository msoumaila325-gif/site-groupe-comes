import { REGLAGES, produit } from "@/data/site";

export const lienWhatsapp = (texte: string) =>
  `https://wa.me/${REGLAGES.whatsapp}?text=${encodeURIComponent(texte)}`;

export const messageProduit = (id: string) =>
  `Bonjour ${REGLAGES.nom}, je suis intéressé(e) par : ${produit(id)?.nom ?? id}. Pouvez-vous m'envoyer le prix et la disponibilité ?`;

export const messageListe = (ids: string[]) =>
  `Bonjour ${REGLAGES.nom}, voici ma liste :\n${ids
    .map((id) => `- ${produit(id)?.nom ?? id}`)
    .join("\n")}\nPouvez-vous m'envoyer les prix ?`;

export const messageQuestion = (texte: string) =>
  `Bonjour ${REGLAGES.nom}, ${texte.trim() || "j'ai une question."}`;
