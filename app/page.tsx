import Image from "next/image";
import Link from "next/link";
import { Monogram } from "@/components/Logo";
import Formules from "@/components/Formules";
import OrderForm from "@/components/OrderForm";
import { PriceList, ProductGrid } from "@/components/Products";
import { CATEGORIES, IMG, PAINS, PATISSERIE, PLATS, SNACKING, VIENNOISERIES } from "@/lib/data";

function SectionHead({ eyebrow, title, children }: { eyebrow: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="sec-head reveal">
      <span className="eyebrow rule">{eyebrow}</span>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}

const VALUES = [
  { title: "Qualité", sub: "Farines sélectionnées", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M6 3h12l3 6-9 12L3 9z" /><path d="M3 9h18M9 3l3 18 3-18" /></svg> },
  { title: "Confiance", sub: "Plus de 35 ans à vos côtés", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M2 12l4-4 4 2 4-3 4 2 4 3-6 6-4-3-3 2z" /></svg> },
  { title: "Passion", sub: "Tout est fait maison", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z" /></svg> },
  { title: "Tradition", sub: "Savoir-faire artisanal", icon: <svg viewBox="0 0 40 40"><use href="#wheat" /></svg> },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero" style={{ padding: 0 }}>
        <div className="hero-txt">
          <Monogram className="hero-mono" />
          <span className="eyebrow">Saint-Laurent-Nouan · Depuis plus de 35 ans</span>
          <h1>
            Le goût du <em>fait maison.</em>
          </h1>
          <span className="script">Le goût du vrai…</span>
          <p className="lead">
            Pains au levain, viennoiseries pur beurre, pâtisseries de saison et plats du midi : votre boulangerie artisanale, chaque jour depuis plus de 35 ans.
          </p>
          <div className="hero-ctas">
            <Link href="#midi" className="btn btn-gold">Commander mon repas →</Link>
            <Link href="#savoirfaire" className="btn btn-line">Découvrir nos produits</Link>
          </div>
        </div>
        <div className="hero-img">
          <Image src={IMG + "categories/01_assortiment_pains.jpg"} alt="Assortiment de pains artisanaux Maison Henry & BE" fill priority sizes="(max-width:900px) 100vw, 50vw" style={{ objectFit: "cover" }} />
          <div className="halal"><i /> Toutes nos viandes sont halal</div>
        </div>
      </section>

      {/* VALUES */}
      <div className="values">
        <div className="wrap">
          {VALUES.map((v) => (
            <div className="val" key={v.title}>
              {v.icon}
              <div><b>{v.title}</b><span>{v.sub}</span></div>
            </div>
          ))}
        </div>
      </div>

      {/* SAVOIR-FAIRE */}
      <section id="savoirfaire">
        <div className="wrap">
          <SectionHead eyebrow="Notre savoir-faire" title="Tout ce que nous préparons pour vous">
            Des catégories claires pour trouver rapidement ce que vous cherchez.
          </SectionHead>
          <div className="cats">
            {CATEGORIES.map((c) => (
              <a className="cat reveal" href={c.href} key={c.title}>
                <Image src={IMG + c.img} alt={c.title} fill sizes="(max-width:560px) 50vw, (max-width:1080px) 33vw, 20vw" />
                <div className="cat-body">
                  <h3>{c.title}</h3>
                  <p>{c.desc}</p>
                  <span className="more">Découvrir</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* STORY */}
      <section className="story">
        <div className="wrap">
          <div className="story-img reveal">
            <div className="img-box">
              <Image src={IMG + "categories/03_patisserie_assortiment.jpg"} alt="Pâtisseries de la maison" fill sizes="(max-width:900px) 100vw, 50vw" />
            </div>
            <div className="story-badge"><div><b>35+</b><span>ans de métier</span></div></div>
          </div>
          <div className="reveal">
            <span className="eyebrow">Tradition · Qualité · Excellence</span>
            <h2>Une maison de boulangers, au cœur de Saint-Laurent-Nouan</h2>
            <p>
              Depuis plus de 35 ans, nous pétrissons, façonnons et cuisons chaque jour sur place, place de la Mairie. Des baguettes de tradition aux pâtisseries de saison, tout est préparé à la main dans notre fournil.
            </p>
            <p>
              Notre spécialité, <strong>Le Saint-Laurent</strong>, dans l&apos;esprit d&apos;un framboisier, est devenue la signature de la maison. Le midi, nous régalons aussi les équipes de la Centrale et des entreprises voisines avec nos sandwichs, pizzas et plats du jour.
            </p>
            <div className="sign">Henry &amp; BE</div>
          </div>
        </div>
      </section>

      {/* ORDER INTRO */}
      <div className="order-intro">
        <div className="wrap">
          <span className="eyebrow rule">Commande en ligne</span>
          <h2>Commandez votre repas du midi ou votre petit déjeuner</h2>
          <p>Choisissez vos produits, ajoutez-les au panier, puis envoyez la commande par WhatsApp ou e-mail.</p>
          <div className="steps">
            <div className="step"><b>1</b>Je choisis</div>
            <div className="step"><b>2</b>J&apos;ajoute au panier</div>
            <div className="step"><b>3</b>J&apos;envoie ma commande</div>
          </div>
          <Link href="#midi" className="btn btn-gold">🍽 Repas du midi</Link>
          <Link href="#petitdej" className="btn btn-line" style={{ marginLeft: 10 }}>☕ Petit déjeuner</Link>
        </div>
      </div>

      {/* MIDI */}
      <section id="midi">
        <div className="wrap">
          <SectionHead eyebrow="Repas du midi" title="Le midi, chez Henry & BE">
            Pour la Centrale et les entreprises : commande entre 8h et 11h pour une livraison vers 12h.
          </SectionHead>

          <div className="menu-block reveal">
            <div className="block-title">
              <h3>Nos formules</h3>
              <p>Le dessert jusqu&apos;à 3,20 € est inclus. Dessert supérieur à 3,20 € : supplément à confirmer.</p>
            </div>
            <Formules />
          </div>

          <div className="menu-block reveal" id="plats-du-midi">
            <div className="block-title"><h3>Plats du midi</h3><p>Une sélection simple, généreuse et adaptée au déjeuner. Toutes nos viandes sont halal.</p></div>
            <ProductGrid items={PLATS} />
          </div>

          <div className="menu-block reveal" id="snacking">
            <div className="block-title"><h3>Snacking</h3><p>Sandwichs et déjeuner rapide.</p></div>
            <ProductGrid items={SNACKING} />
          </div>

          <div className="menu-block reveal" id="patisserie">
            <div className="block-title"><h3>Pâtisserie &amp; desserts</h3><p>Classiques et créations selon la saison. Prix communiqués sur demande.</p></div>
            <ProductGrid items={PATISSERIE} />
          </div>
        </div>
      </section>

      {/* PETIT DEJ */}
      <section id="petitdej" style={{ background: "#fff9f0" }}>
        <div className="wrap">
          <SectionHead eyebrow="Petit déjeuner" title="Viennoiseries & pains">Sortis du four chaque matin, à partir de 7h.</SectionHead>
          <div className="twocol">
            <div className="listcard reveal">
              <div className="img-box"><Image src={IMG + "categories/02_viennoiseries_assortiment.jpg"} alt="Viennoiseries" fill sizes="(max-width:900px) 100vw, 50vw" /></div>
              <div className="listcard-body"><h4>Viennoiseries</h4><PriceList items={VIENNOISERIES} /></div>
            </div>
            <div className="listcard reveal" id="pains">
              <div className="img-box"><Image src={IMG + "products/18_pains.jpg"} alt="Pains" fill sizes="(max-width:900px) 100vw, 50vw" /></div>
              <div className="listcard-body"><h4>Pains</h4><PriceList items={PAINS} /></div>
            </div>
          </div>
        </div>
      </section>

      {/* COMMANDER */}
      <section className="order" id="commander">
        <div className="wrap">
          <SectionHead eyebrow="Commander" title="Votre commande">
            ⏰ Centrale : commande entre <strong>8h et 11h</strong> pour une livraison vers <strong>12h</strong>.
          </SectionHead>
          <OrderForm />
        </div>
      </section>

      {/* SUIVRE CTA */}
      <section className="track" style={{ padding: "70px 0" }}>
        <div className="wrap">
          <div>
            <span className="eyebrow">Suivre ma commande</span>
            <h2>Où en est votre commande ?</h2>
            <p>Munissez-vous du numéro reçu à la confirmation (ex. BH260916ABCD).</p>
          </div>
          <div style={{ textAlign: "right" }}>
            <Link href="/suivre" className="btn btn-gold">Suivre ma commande →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
