"use client";

import { useRef, useState } from "react";
import { useCart } from "./CartProvider";
import { LIEUX, SHOP, eur } from "@/lib/data";

const EMPTY = { nom: "", tel: "", mail: "", lieu: LIEUX[0], soc: "", adr: "", notes: "" };

function orderNumber() {
  const d = new Date().toISOString().slice(2, 10).replace(/-/g, "");
  return "BH" + d + Math.random().toString(36).slice(2, 6).toUpperCase().padEnd(4, "X");
}

export default function OrderForm() {
  const { items, total, changeQty, toast } = useCart();
  const [f, setF] = useState(EMPTY);
  const [sentNum, setSentNum] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const set = (k: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setF({ ...f, [k]: e.target.value });

  const send = (via: "wa" | "mail") => {
    if (!items.length) return toast("Votre panier est vide");
    if (!formRef.current?.reportValidity()) return;
    const num = orderNumber();
    const lines = items.map(
      (c) => `• ${c.q} × ${c.name}${c.detail ? ` (${c.detail})` : ""} — ${c.price != null ? eur(c.price * c.q) : "à confirmer"}`
    );
    const extra = [
      f.mail && `Email : ${f.mail}`,
      `Lieu : ${f.lieu}`,
      f.soc && `Société : ${f.soc}`,
      f.adr && `Adresse : ${f.adr}`,
      f.notes && `Notes : ${f.notes}`,
    ].filter(Boolean);
    const text = `Commande ${num} — ${SHOP.name}\n\n${lines.join("\n")}\n\nTotal indicatif : ${eur(total)}\n\nNom : ${f.nom}\nTél : ${f.tel}\n${extra.join("\n")}`;
    const url =
      via === "wa"
        ? `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(text)}`
        : `mailto:${SHOP.email}?subject=${encodeURIComponent("Commande " + num)}&body=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
    setSentNum(num);
    toast(`Commande ${num} préparée — envoyez le message pour confirmer`);
  };

  return (
    <div className="order-grid">
      <form className="panel" ref={formRef} onSubmit={(e) => e.preventDefault()}>
        <h3>Vos coordonnées</h3>
        <div className="form-grid">
          <div>
            <label htmlFor="f-nom">Nom / Prénom *</label>
            <input id="f-nom" required autoComplete="name" value={f.nom} onChange={set("nom")} />
          </div>
          <div>
            <label htmlFor="f-tel">Téléphone *</label>
            <input id="f-tel" type="tel" required autoComplete="tel" value={f.tel} onChange={set("tel")} />
          </div>
          <div>
            <label htmlFor="f-mail">Email (optionnel)</label>
            <input id="f-mail" type="email" autoComplete="email" value={f.mail} onChange={set("mail")} />
          </div>
          <div>
            <label htmlFor="f-lieu">Lieu</label>
            <select id="f-lieu" value={f.lieu} onChange={set("lieu")}>
              {LIEUX.map((l) => (
                <option key={l}>{l}</option>
              ))}
            </select>
          </div>
          <div className="full">
            <label htmlFor="f-soc">Société</label>
            <input id="f-soc" autoComplete="organization" value={f.soc} onChange={set("soc")} />
          </div>
          <div className="full">
            <label htmlFor="f-adr">Adresse / précisions</label>
            <input id="f-adr" value={f.adr} onChange={set("adr")} />
          </div>
          <div className="full">
            <label htmlFor="f-notes">Notes</label>
            <textarea id="f-notes" placeholder="Allergies, heure souhaitée…" value={f.notes} onChange={set("notes")} />
          </div>
        </div>
      </form>

      <aside className="panel">
        <h3>🛒 Panier</h3>
        <ul className="cart-list">
          {items.length === 0 ? (
            <li className="empty">
              Votre panier est vide.
              <br />
              Ajoutez des produits depuis la carte.
            </li>
          ) : (
            items.map((c, i) => (
              <li className="cart-item" key={c.name + c.detail}>
                <div className="ci-n">
                  {c.name}
                  {c.detail && <small>{c.detail}</small>}
                </div>
                <div className="qty">
                  <button aria-label="Retirer un" onClick={() => changeQty(i, -1)}>−</button>
                  <span>{c.q}</span>
                  <button aria-label="Ajouter un" onClick={() => changeQty(i, 1)}>+</button>
                </div>
                <span className="ci-p">
                  {c.price != null ? eur(c.price * c.q) : <small style={{ fontFamily: "var(--sans)", fontSize: ".72rem", opacity: 0.7 }}>à confirmer</small>}
                </span>
              </li>
            ))
          )}
        </ul>
        <div className="total">
          <span>Total indicatif</span>
          <b>{eur(total)}</b>
        </div>
        <div className="send">
          <button className="btn btn-wa" onClick={() => send("wa")}>📱 Envoyer via WhatsApp</button>
          <button className="btn btn-choco" onClick={() => send("mail")}>✉ Envoyer par e-mail</button>
        </div>
        {sentNum && (
          <p className="sent">
            Votre numéro de commande : <strong>{sentNum}</strong>. Conservez-le pour suivre votre commande.
          </p>
        )}
        <p className="fineprint">Le total est indicatif. Les articles « sur demande » seront confirmés par la boulangerie.</p>
      </aside>
    </div>
  );
}
