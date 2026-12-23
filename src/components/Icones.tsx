type P = { className?: string };
const S = (d: React.ReactNode) => function Icone({ className }: P) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>;
};
export const IcoWhatsapp = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2s.2-1.1.2-1.2-.3-.2-.5-.3Z"/></svg>
);
export const IcoCoeur = S(<path d="M12 20.5C5 15.6 2.5 12 2.5 8.4 2.5 5.5 4.7 3.5 7.3 3.5c2 0 3.7 1.1 4.7 3 1-1.9 2.7-3 4.7-3 2.6 0 4.8 2 4.8 4.9 0 3.6-2.5 7.2-9.5 12.1Z"/>);
export const IcoLoupe = S(<><circle cx="11" cy="11" r="7"/><path d="m16 16 5 5"/></>);
export const IcoFleche = S(<path d="M4 12h15M13 6l6 6-6 6"/>);
export const IcoGauche = S(<path d="m15 5-7 7 7 7"/>);
export const IcoDroite = S(<path d="m9 5 7 7-7 7"/>);
export const IcoEclair = S(<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/>);
export const IcoFlamme = S(<path d="M12 2c1 3 4 5 4 9a4 4 0 0 1-8 0c0-2 1-3 1-3s0 2 2 2c0-3-1-5 1-8ZM6 22h12"/>);
export const IcoBureau = S(<path d="M3 9h18v3H3zM5 12v8M19 12v8M9 5h6v4H9z"/>);
export const IcoChantier = S(<path d="M2 20h20M4 20V10l8-6 8 6v10M9 20v-6h6v6"/>);
export const IcoLit = S(<path d="M3 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6M3 18h18M3 18v2M21 18v2M6 10V7a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v3"/>);
export const IcoCanape = S(<path d="M4 12V9a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v3M2 12h20v5H2zM5 17v2M19 17v2"/>);
export const IcoCarreaux = S(<path d="M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z"/>);
export const IcoGoutte = S(<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z"/>);
export const IcoLieu = S(<><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12Z"/><circle cx="12" cy="10" r="2.5"/></>);
export const IcoTel = S(<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/>);
export const IcoMail = S(<><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></>);
export const IcoHorloge = S(<><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>);
export const IcoMenu = S(<path d="M3 6h18M3 12h18M3 18h18"/>);
export const IcoCroix = S(<path d="M6 6l12 12M18 6 6 18"/>);
export const IcoFacebook = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 22v-8h2.7l.4-3.2h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V4.4c-.3 0-1.3-.1-2.5-.1-2.4 0-4.1 1.5-4.1 4.2v2.3H7.5V14h2.7v8h3.3Z"/></svg>
);

export const ICONES_CATEGORIE: Record<string, React.ComponentType<P>> = {
  chambres: IcoLit, salons: IcoCanape, carrelage: IcoCarreaux, finitions: IcoGoutte,
  energie: IcoEclair, incendie: IcoFlamme, "mobilier-bureau": IcoBureau, chantiers: IcoChantier,
};
