export const IMG = "https://maisonhenrybe.fr/storage/";

export const SHOP = {
  name: "Maison Henry & BE",
  tagline: "Artisan Boulanger · Pâtissier",
  address: "16 place de la Mairie",
  city: "Saint-Laurent-Nouan",
  phoneFixe: "02 54 87 70 27",
  phoneMobile: "07 66 88 03 98",
  whatsapp: "33766880398",
  email: "maison.henry.be@gmail.com",
  hours: ["07h00 – 13h30", "16h00 – 19h00"],
};

export type Product = {
  name: string;
  desc?: string;
  price: number | null; // null = « Sur demande »
  img?: string;
  unit?: string;
};

export const CATEGORIES = [
  { title: "Pains", desc: "Baguette, tradition, complet, campagne, compagrain…", img: "categories/01_assortiment_pains.jpg", href: "#pains" },
  { title: "Viennoiseries", desc: "Croissant, pain au chocolat, suisse, raisins, chausson…", img: "categories/02_viennoiseries_assortiment.jpg", href: "#petitdej" },
  { title: "Pâtisserie", desc: "Classiques, créations maison et desserts selon la saison.", img: "categories/03_patisserie_assortiment.jpg", href: "#patisserie" },
  { title: "Snacking", desc: "Sandwichs, pizza poulet champignons et déjeuner rapide.", img: "categories/04_snacking_sandwich.jpg", href: "#snacking" },
  { title: "Plats du midi", desc: "Tajine, couscous, pâtes et plats du jour.", img: "categories/05_plats_du_midi.jpg", href: "#plats-du-midi" },
];

export const PLATS: Product[] = [
  { name: "Tajine poulet olives & frites", desc: "Poulet, olives, sauce parfumée et frites.", price: 9.5, img: "products/08_tajine_poulet_olives_citron.jpg" },
  { name: "Couscous légumes · poulet · merguez", desc: "Sur commande au plus tard la veille.", price: 13, img: "products/09_couscous_poulet_merguez.jpg" },
  { name: "Pâtes au saumon", desc: "Plat du midi.", price: 8.5, img: "products/10_pates_saumon.jpg" },
  { name: "Pâtes poulet champignons", desc: "Poulet et champignons, sauce crémeuse.", price: 8.8, img: "products/11_pates_poulet_champignons.jpg" },
  { name: "Autre plat du jour", desc: "Renseignez-vous sur le plat du jour.", price: null, img: "products/05_plats_du_midi.jpg" },
];

export const SNACKING: Product[] = [
  { name: "Poulet mariné aux herbes", desc: "Poulet mariné aux herbes, crudités et sauce.", price: 5.9, img: "products/12_sandwich_poulet_marine.jpg" },
  { name: "Poulet curry & crudités", desc: "Poulet curry, crudités et sauce.", price: 5.9, img: "products/13_sandwich_poulet_curry.jpg" },
  { name: "Thon & crudités", desc: "Thon et crudités.", price: 5.9, img: "products/14_sandwich_thon_crudites.jpg" },
  { name: "Jambon fromage beurre", desc: "Un grand classique.", price: 4.9, img: "products/15_sandwich_jambon_fromage_beurre.jpg" },
  { name: "Part de pizza poulet champignons", desc: "À déguster seule ou en formule.", price: 3.5, img: "products/07_formule_pizza.jpg" },
];

export const PATISSERIE: Product[] = [
  { name: "Le Saint-Laurent", desc: "Spécialité de la maison depuis plus de 35 ans, dans l'esprit d'un framboisier.", price: null, img: "products/16_patisserie_creation.jpg" },
  { name: "Forêt noire", desc: "Un grand classique chocolat & cerise.", price: null, img: "products/03_patisserie_assortiment.jpg" },
  { name: "Mazarat", desc: "Création pâtissière de la maison.", price: null, img: "products/16_patisserie_creation.jpg" },
  { name: "Choco praliné", desc: "Pour les amateurs de chocolat.", price: null, img: "products/16_patisserie_creation.jpg" },
  { name: "Éclair", desc: "Chocolat ou selon le parfum disponible.", price: null, img: "products/03_patisserie_assortiment.jpg" },
  { name: "Tartelettes", desc: "Fraise, citron, framboise, chocolat… selon la saison.", price: null, img: "products/03_patisserie_assortiment.jpg" },
  { name: "Paris-Brest", desc: "Classique gourmand à la crème pralinée.", price: null, img: "products/16_patisserie_creation.jpg" },
  { name: "Fraisier & autres créations", desc: "La sélection change avec les fruits et la saison.", price: null, img: "products/03_patisserie_assortiment.jpg" },
];

export const VIENNOISERIES: Product[] = [
  { name: "Pain au chocolat", price: 1.3 },
  { name: "Croissant", price: 1.2 },
  { name: "Pain suisse", price: 1.8 },
  { name: "Pain aux raisins", price: 1.8 },
  { name: "Chausson aux pommes", price: 1.5 },
];

export const PAINS: Product[] = [
  { name: "Baguette", price: 1.1 },
  { name: "Tradition", price: 1.25 },
  { name: "Pain complet", price: 2 },
  { name: "Campagne (Campanlou)", desc: "Pain de campagne au kg.", price: 7.5, unit: "/kg" },
  { name: "Compagrain baguette", price: 1.4 },
  { name: "Compagrain bâtard", price: 2 },
];

export const FORMULE_PRICE = 8.8;
export const SANDWICH_CHOICES = SNACKING.slice(0, 4).map((p) => p.name);
export const DESSERT_CHOICES = ["Choix du jour jusqu'à 3,20 €", "Tartelette fraise", "Tartelette citron", "Tartelette framboise", "Éclair"];
export const BOISSON_CHOICES = ["Eau", "Cola", "Jus d'orange"];
export const LIEUX = ["Centrale EDF", "Entreprise", "Retrait en boutique", "Autre livraison"];

export const eur = (n: number) => n.toFixed(2).replace(".", ",") + " €";
