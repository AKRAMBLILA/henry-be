"use client";

import { useState } from "react";

const STEPS = ["Reçue", "En préparation", "Prête / en livraison", "Livrée"];

export default function TrackForm() {
  const [num, setNum] = useState("");
  const [tel, setTel] = useState("");
  const [result, setResult] = useState<{ ok: boolean; num: string } | null>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const n = num.trim().toUpperCase();
    // TODO: replace with a real lookup (API route / database) once orders are stored server-side.
    setResult({ ok: /^BH\d{6}[A-Z0-9]{4}$/.test(n), num: n });
  };

  return (
    <div className="panel" style={{ maxWidth: 640, margin: "0 auto" }}>
      <form onSubmit={submit} className="form-grid">
        <div className="full">
          <label htmlFor="t-num">N° de commande</label>
          <input id="t-num" required placeholder="BH260916ABCD" value={num} onChange={(e) => setNum(e.target.value)} />
        </div>
        <div className="full">
          <label htmlFor="t-tel">Téléphone (optionnel, pour sécuriser)</label>
          <input id="t-tel" type="tel" value={tel} onChange={(e) => setTel(e.target.value)} />
        </div>
        <div className="full">
          <button className="btn btn-choco" style={{ width: "100%", justifyContent: "center" }}>
            Voir le statut
          </button>
        </div>
      </form>
      <div role="status">
        {result &&
          (result.ok ? (
            <div className="status">
              Commande <strong>{result.num}</strong>
              <ol>
                {STEPS.map((s, i) => (
                  <li key={s} className={i <= 1 ? "on" : ""}>{s}</li>
                ))}
              </ol>
            </div>
          ) : (
            <p className="sent">Numéro non reconnu. Vérifiez le format (ex. BH260916ABCD).</p>
          ))}
      </div>
    </div>
  );
}
