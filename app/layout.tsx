import type { Metadata } from "next";
import { Playfair_Display, Montserrat, Pinyon_Script } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/CartProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingCart from "@/components/FloatingCart";
import RevealObserver from "@/components/RevealObserver";
import { LogoSymbols } from "@/components/Logo";
import { SHOP } from "@/lib/data";

const serif = Playfair_Display({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif", display: "swap" });
const sans = Montserrat({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--font-sans", display: "swap" });
const script = Pinyon_Script({ subsets: ["latin"], weight: "400", variable: "--font-script", display: "swap" });

export const metadata: Metadata = {
  title: { default: `${SHOP.name} · Artisan Boulanger – Pâtissier · ${SHOP.city}`, template: `%s · ${SHOP.name}` },
  description: `${SHOP.name}, artisan boulanger-pâtissier à ${SHOP.city} depuis plus de 35 ans. Pains, viennoiseries, pâtisseries, snacking et plats du midi.`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${serif.variable} ${sans.variable} ${script.variable}`}>
      <body>
        <LogoSymbols />
        <CartProvider>
          <div className="topbar">
            <div className="wrap">
              <span>Centrale : commandez entre <b>8h et 11h</b> · livraison vers <b>12h</b></span>
              <span>
                {SHOP.address}, {SHOP.city} · <a href="tel:0254877027">{SHOP.phoneFixe}</a> · <a href="tel:0766880398">{SHOP.phoneMobile}</a>
              </span>
            </div>
          </div>
          <Header />
          <main id="top">{children}</main>
          <Footer />
          <FloatingCart />
          <RevealObserver />
        </CartProvider>
      </body>
    </html>
  );
}
