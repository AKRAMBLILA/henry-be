"use client";

import Image from "next/image";
import { useState } from "react";
import { useCart } from "./CartProvider";
import { BOISSON_CHOICES, DESSERT_CHOICES, FORMULE_PRICE, IMG, SANDWICH_CHOICES, eur } from "@/lib/data";

type Field = { key: string; label: string; options: string[] };

function Formule({ title, text, img, fields, fixed }: { title: string; text: string; img: string; fields: Field[]; fixed?: string }) {
  const { add, toast } = useCart();
  const [sel, setSel] = useState<Record<string, string>>({});
  const id = title.toLowerCase().replace(/\s+/g, "-");

  const submit = () => {
    if (fields.some((f) => !sel[f.key])) {
      toast("Merci de compléter tous les choix de la formule");
      return;
    }
    const parts = [...(fixed ? [fixed] : []), ...fields.map((f) => sel[f.key])];
    add(title, FORMULE_PRICE, parts.join(" · "));
    setSel({});
  };

  return (
    <article className="formule">
      <div className="img-box">
        <Image src={IMG + img} alt={title} fill sizes="140px" />
      </div>
      <div>
        <span className="tag">Formule · {eur(FORMULE_PRICE)}</span>
        <h4>{title}</h4>
        <p>{text}</p>
        {fields.map((f) => (
          <div key={f.key}>
            <label htmlFor={`${id}-${f.key}`}>{f.label}</label>
            <select id={`${id}-${f.key}`} value={sel[f.key] ?? ""} onChange={(e) => setSel({ ...sel, [f.key]: e.target.value })}>
              <option value="">Choisir…</option>
              {f.options.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </div>
        ))}
        <div className="row">
          <span className="price">{eur(FORMULE_PRICE)}</span>
          <button className="add" onClick={submit}>
            Ajouter la formule
          </button>
        </div>
      </div>
    </article>
  );
}

export default function Formules() {
  const dessert = { key: "dessert", label: "Dessert", options: DESSERT_CHOICES };
  const boisson = { key: "boisson", label: "Boisson", options: BOISSON_CHOICES };
  return (
    <div className="formules">
      <Formule
        title="Formule Sandwich"
        text="1 sandwich au choix + 1 dessert jusqu'à 3,20 € + 1 boisson."
        img="categories/04_snacking_sandwich.jpg"
        fields={[{ key: "sandwich", label: "Sandwich", options: SANDWICH_CHOICES }, dessert, boisson]}
      />
      <Formule
        title="Formule Pizza"
        text="1 part de pizza poulet champignons + 1 dessert jusqu'à 3,20 € + 1 boisson. Part seule : 3,50 €."
        img="products/07_formule_pizza.jpg"
        fixed="Pizza poulet champignons"
        fields={[dessert, boisson]}
      />
    </div>
  );
}
