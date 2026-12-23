import type { Metadata } from "next";
import { REGLAGES } from "@/data/site";
import { messageQuestion } from "@/lib/whatsapp";
import BoutonWhatsapp from "@/components/BoutonWhatsapp";
import Question from "@/components/Question";
import { IcoFacebook, IcoHorloge, IcoLieu, IcoMail, IcoTel } from "@/components/Icones";

export const metadata: Metadata = {
  title: "Contact et adresse",
  description: `Contactez ${REGLAGES.nom} : ${REGLAGES.adresse.ligne1}, ${REGLAGES.adresse.ligne2}, Bamako. Téléphone ${REGLAGES.telephone}, WhatsApp ${REGLAGES.whatsappAffiche}.`,
};

export default function Contact() {
  const a = REGLAGES.adresse;
  const tel = (t: string) => `tel:${t.replace(/\s/g, "")}`;
  return (
    <div className="large contact bande">
      <div>
        <p className="sur">Contact</p>
        <h1>Nous trouver à Bamako</h1>
        <ul className="infos">
          <li><IcoLieu className="ico" /><span><b>Adresse</b>{a.ligne1}<br />{a.ligne2}, {a.ville}</span></li>
          <li><IcoTel className="ico" /><span><b>Téléphone</b><a href={tel(REGLAGES.telephone)}>{REGLAGES.telephone}</a><br />
            {REGLAGES.telephonesFixes.map((t, i) => <span key={t}>{i > 0 && " · "}<a href={tel(t)}>{t}</a></span>)}</span></li>
          <li><IcoTel className="ico" /><span><b>WhatsApp</b><a href={`https://wa.me/${REGLAGES.whatsapp}`} target="_blank" rel="noopener noreferrer">{REGLAGES.whatsappAffiche}</a></span></li>
          <li><IcoMail className="ico" /><span><b>E-mail</b><a href={`mailto:${REGLAGES.email}`}>{REGLAGES.email}</a></span></li>
          <li><IcoHorloge className="ico" /><span><b>Horaires</b>{REGLAGES.horaires}</span></li>
          <li><IcoFacebook className="ico" /><span><b>Facebook</b><a href={REGLAGES.facebook} target="_blank" rel="noopener noreferrer">Groupe CO.M.ES · {REGLAGES.abonnesFacebook} abonnés</a></span></li>
        </ul>
        <div className="actions"><BoutonWhatsapp message={messageQuestion("")}>Écrire sur WhatsApp</BoutonWhatsapp></div>
        <div className="parler"><h2>Une question rapide&nbsp;?</h2><Question /></div>
      </div>
      <div className="carte-plan"><iframe title={`Carte : ${a.ligne2}, ${a.ville}`} src={REGLAGES.carte} loading="lazy" /></div>
    </div>
  );
}
