import type { Metadata } from "next";
import ListeSelection from "@/components/ListeSelection";

export const metadata: Metadata = { title: "Ma liste", robots: { index: false } };

export default function Selection() {
  return (
    <div className="large page-simple">
      <h1>Ma liste</h1>
      <ListeSelection />
    </div>
  );
}
