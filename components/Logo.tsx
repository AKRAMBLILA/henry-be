/** SVG symbols for the HB monogram (chef hat + HB + wheat) and a wheat icon. Rendered once in the layout. */
export function LogoSymbols() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <symbol id="mono" viewBox="0 0 120 150">
        <g fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinejoin="round" strokeLinecap="round">
          <path d="M40 40c-10 0-16-7-16-15 0-9 8-15 16-14 2-8 10-13 20-13s18 5 20 13c8-1 16 5 16 14 0 8-6 15-16 15" />
          <path d="M40 40v8h40v-8" />
          <path d="M44 44h32" />
        </g>
        <text x="58" y="128" textAnchor="middle" fontFamily="var(--font-serif), Georgia, serif" fontSize="78" fontWeight="500" fill="currentColor" letterSpacing="-10">
          HB
        </text>
        <g fill="#C9A66B">
          <path d="M38 140c20-10 50-40 74-78" stroke="#C9A66B" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          {[
            [104, 70, 38], [96, 80, 38], [88, 90, 38], [80, 99, 38],
            [110, 80, 68], [102, 90, 68], [94, 100, 68], [86, 109, 68],
          ].map(([cx, cy, r]) => (
            <ellipse key={`${cx}-${cy}`} cx={cx} cy={cy} rx="3.2" ry="8" transform={`rotate(${r} ${cx} ${cy})`} />
          ))}
        </g>
      </symbol>
      <symbol id="wheat" viewBox="0 0 40 40">
        <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <path d="M8 36C16 26 24 16 32 4" />
          <path d="M27 11c-4-1-6-4-6-7 4 1 6 4 6 7zM27 11c1-4 4-6 7-6-1 4-4 6-7 6zM22 18c-4-1-6-4-6-7 4 1 6 4 6 7zM22 18c1-4 4-6 7-6-1 4-4 6-7 6zM17 25c-4-1-6-4-6-7 4 1 6 4 6 7zM17 25c1-4 4-6 7-6-1 4-4 6-7 6z" />
        </g>
      </symbol>
    </svg>
  );
}

export function Monogram({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 150" aria-hidden="true">
      <use href="#mono" />
    </svg>
  );
}

export function Brand() {
  return (
    <>
      <Monogram />
      <span>
        <span className="brand-name">
          Maison Henry <em>&amp;</em> BE
        </span>
        <span className="brand-sub">Artisan Boulanger · Pâtissier</span>
      </span>
    </>
  );
}
