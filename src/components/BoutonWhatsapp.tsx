import { lienWhatsapp } from "@/lib/whatsapp";
import { IcoWhatsapp } from "./Icones";

export default function BoutonWhatsapp({ message, children, className = "btn btn-wa" }: {
  message: string; children: React.ReactNode; className?: string;
}) {
  return (
    <a className={className} href={lienWhatsapp(message)} target="_blank" rel="noopener noreferrer">
      <IcoWhatsapp className="ico" />{children}
    </a>
  );
}
