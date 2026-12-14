"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";
import { eur } from "@/lib/data";

export default function FloatingCart() {
  const { count, total } = useCart();
  return (
    <Link href="/#commander" className={`fab${count > 0 ? " show" : ""}`}>
      🛒 Panier · {count} · {eur(total)}
    </Link>
  );
}
