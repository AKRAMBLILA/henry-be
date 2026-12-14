import type { Metadata } from "next";
import Link from "next/link";
import TrackForm from "@/components/TrackForm";

export const metadata: Metadata = { title: "Suivre ma commande" };

export default function SuivrePage() {
  return (
    <>
      <div className="page-hero">
        <div className="wrap">
          <p className="crumb">
            <Link href="/">Accueil</Link> / Suivre ma commande
          </p>
          <h1>Suivre ma commande</h1>
          <p style={{ color: "var(--beige)", marginTop: 8 }}>
            Entrez le numéro de commande reçu à la confirmation (ex. BH260916ABCD).
          </p>
        </div>
      </div>
      <section className="order">
        <div className="wrap">
          <TrackForm />
        </div>
      </section>
    </>
  );
}
