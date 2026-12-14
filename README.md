# Maison Henry & BE

Site of **Maison Henry & BE**, artisan boulanger-pâtissier in Saint-Laurent-Nouan, built with Next.js 16 (App Router + TypeScript) and the brand guidelines (Chocolat Brown `#43210F`, Gold Champagne `#C9A66B`, Ivory Cream `#F8F1E6`, Beige Warm `#E8D7B3` · Playfair Display + Montserrat).

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm start       # serve the production build
```

## Structure

| Path | Content |
| --- | --- |
| `app/page.tsx` | Home: hero, values, categories, story, formules, plats, snacking, pâtisserie, viennoiseries & pains, order form |
| `app/suivre/page.tsx` | Order tracking page |
| `app/globals.css` | Brand colours, typography and layout |
| `lib/data.ts` | Products, prices, shop details: edit the menu here |
| `components/` | Cart (context + localStorage), formules, product grid, order form, tracking form, logo, header, footer |

## Notes

- Orders are sent by WhatsApp or e-mail from the browser; nothing is stored server-side yet.
- The tracking page only checks the order-number format and shows a sample status (see the TODO in `components/TrackForm.tsx`).
- Photos load from `maisonhenrybe.fr/storage` (allowed in `next.config.ts`).
