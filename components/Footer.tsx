import Link from "next/link";
import { Brand } from "./Logo";
import { SHOP } from "@/lib/data";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div>
            <Link href="/" className="brand">
              <Brand />
            </Link>
            <p style={{ marginTop: 18, maxWidth: 300 }}>
              Boulangerie · Pâtisserie · Snacking. Votre artisan à {SHOP.city} depuis plus de 35 ans.
            </p>
            <div className="script">Le goût du vrai…</div>
          </div>
          <div>
            <h5>Nous trouver</h5>
            <p>
              {SHOP.address}
              <br />
              {SHOP.city}
            </p>
          </div>
          <div>
            <h5>Horaires</h5>
            <p>
              {SHOP.hours[0]}
              <br />
              {SHOP.hours[1]}
            </p>
          </div>
          <div>
            <h5>Contact</h5>
            <ul>
              <li><a href="tel:0254877027">Fixe · {SHOP.phoneFixe}</a></li>
              <li><a href="tel:0766880398">Mobile · {SHOP.phoneMobile}</a></li>
              <li><a href={`mailto:${SHOP.email}`}>{SHOP.email}</a></li>
              <li><a href={`https://wa.me/${SHOP.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
            </ul>
          </div>
        </div>
        <div className="copy">
          <span>© {new Date().getFullYear()} {SHOP.name} · Tradition · Qualité · Excellence</span>
          <span>Toutes nos viandes sont halal</span>
        </div>
      </div>
    </footer>
  );
}
