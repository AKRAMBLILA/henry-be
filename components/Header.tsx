"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "./CartProvider";
import { Brand } from "./Logo";
import { SHOP } from "@/lib/data";

const LINKS = [
  { href: "/#savoirfaire", label: "Savoir-faire" },
  { href: "/#midi", label: "Repas midi" },
  { href: "/#petitdej", label: "Petit déjeuner" },
  { href: "/suivre", label: "Suivre" },
];

export default function Header() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header>
      <div className="wrap">
        <Link href="/" className="brand" aria-label="Maison Henry & BE, accueil">
          <Brand />
        </Link>
        <nav className={open ? "open" : ""} aria-label="Navigation principale">
          <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            ☰
          </button>
          <ul>
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={close}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={`https://wa.me/${SHOP.whatsapp}`} target="_blank" rel="noopener noreferrer" onClick={close}>
                WhatsApp
              </a>
            </li>
            <li>
              <Link href="/#commander" className="cart-btn" onClick={close}>
                Commander <span className="cart-count">{count}</span>
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
