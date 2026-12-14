"use client";

import Image from "next/image";
import { useState } from "react";
import { useCart } from "./CartProvider";
import { IMG, eur, type Product } from "@/lib/data";

function AddButton({ p, mini }: { p: Product; mini?: boolean }) {
  const { add } = useCart();
  const [done, setDone] = useState(false);
  return (
    <button
      className={`add${mini ? " mini" : ""}${done ? " done" : ""}`}
      aria-label={`Ajouter ${p.name}`}
      onClick={() => {
        add(p.name, p.price);
        setDone(true);
        setTimeout(() => setDone(false), 700);
      }}
    >
      {mini ? "+" : "Ajouter"}
    </button>
  );
}

/** Grid of product cards with photo. */
export function ProductGrid({ items }: { items: Product[] }) {
  return (
    <div className="products">
      {items.map((p) => (
        <article className="prod" key={p.name}>
          <div className="prod-img">
            {p.img && <Image src={IMG + p.img} alt={p.name} fill sizes="(max-width:560px) 100vw, 280px" />}
          </div>
          <div className="prod-body">
            <h4>{p.name}</h4>
            <p>{p.desc}</p>
            <div className="prod-foot">
              {p.price != null ? <span className="price">{eur(p.price)}</span> : <span className="price ask">Sur demande</span>}
              <AddButton p={p} />
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

/** Compact price list (viennoiseries, pains). */
export function PriceList({ items }: { items: Product[] }) {
  return (
    <div>
      {items.map((p) => (
        <div className="li" key={p.name}>
          <div className="n">
            {p.name}
            {p.desc && <small>{p.desc}</small>}
          </div>
          <span className="price">
            {p.price != null ? eur(p.price) : "—"}
            {p.unit}
          </span>
          <AddButton p={p} mini />
        </div>
      ))}
    </div>
  );
}
