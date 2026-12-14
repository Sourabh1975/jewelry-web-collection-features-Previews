/**
 * AURELIA Digital Blueprint — Core Data, Live State & Jewelry Studio Artwork
 */

const LUXURY_IMG = "https://lh3.googleusercontent.com/aida/ALJJyrDWBhOnW8PbCoQdz-Nz-neOnonSwpMtk5yqW9aVpkLMCLi-1QMQm9EjKgATJHtxxSyuycU10J65OoGHwEl2khphGV0R_ZVBvVtmQEZrpkjlBLKdNcucH73w6mfM1gA4SSN83-nzICTD_-SX-mA7j3LztcPjhbH5XMLAU9pVZTR_0lNFbabNPzIgJNzZZTNTz58NuYoCPSBkxZe3U37ubWRWmEdUAOBI3GneQplOryGW";

const CURRENCY_CONFIG = {
  INR: { symbol: "₹", rate: 1, locale: "en-IN", label: "INR (₹)" },
  USD: { symbol: "$", rate: 0.0119, locale: "en-US", label: "USD ($)" },
  AED: { symbol: "AED ", rate: 0.0437, locale: "en-AE", label: "AED (د.إ)" },
  GBP: { symbol: "£", rate: 0.0094, locale: "en-GB", label: "GBP (£)" }
};

const METAL_TONES = {
  "22k": { label: "22K Yellow Gold", purity: "916 BIS", mult: 1.0, c1: "#f5df9c", c2: "#cfa552", c3: "#84601b", swatch: "#d4af37" },
  "18k": { label: "18K Champagne Gold", purity: "750 BIS", mult: 0.85, c1: "#f7e7bd", c2: "#d8b97c", c3: "#997837", swatch: "#e5c281" },
  "rose": { label: "18K Rose Gold", purity: "750 BIS", mult: 0.86, c1: "#f7d9cf", c2: "#d49989", c3: "#955c4e", swatch: "#dda495" },
  "white": { label: "18K White Gold", purity: "750 Rhodium", mult: 0.88, c1: "#f7f8fa", c2: "#cfd4d9", c3: "#7c8288", swatch: "#dfe2e6" },
  "platinum": { label: "Platinum 950", purity: "PT 950", mult: 0.96, c1: "#ffffff", c2: "#bfc5cc", c3: "#686e75", swatch: "#c8cdd3" }
};

const METAL_SVG_MAP = METAL_TONES;

function getJewelryArtworkSVG(kind = "choker", toneKey = "22k", extraClass = "w-full h-full", transparentBg = false) {
  const m = METAL_TONES[toneKey] || METAL_TONES["22k"];
  const uid = `g_${kind}_${toneKey}_${Math.random().toString(36).slice(2, 7)}`;

  if (kind === "ring") {
    return `
      <svg viewBox="0 0 400 320" class="${extraClass}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="${uid}_bg" cx="50%" cy="42%" r="65%">
            <stop offset="0%" stop-color="#fffdf9"/><stop offset="100%" stop-color="#ede8df"/>
          </radialGradient>
          <linearGradient id="${uid}_metal" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${m.c1}"/><stop offset="50%" stop-color="${m.c2}"/><stop offset="100%" stop-color="${m.c3}"/>
          </linearGradient>
          <linearGradient id="${uid}_gem" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#ffffff"/><stop offset="45%" stop-color="#eef5fa"/><stop offset="100%" stop-color="#c9dae6"/>
          </linearGradient>
        </defs>
        ${transparentBg ? "" : `<rect width="400" height="320" fill="url(#${uid}_bg)"/><ellipse cx="200" cy="252" rx="88" ry="14" fill="#1b1c1a" opacity="0.08"/>`}
        <ellipse cx="200" cy="182" rx="74" ry="62" fill="none" stroke="url(#${uid}_metal)" stroke-width="18"/>
        <ellipse cx="200" cy="182" rx="66" ry="54" fill="none" stroke="#ffffff" stroke-opacity="0.45" stroke-width="2"/>
        <path d="M168 122 L200 135 L232 122 L218 100 L182 100 Z" fill="url(#${uid}_metal)"/>
        <polygon points="200,52 240,86 226,120 174,120 160,86" fill="url(#${uid}_gem)" stroke="#9cb1bf" stroke-width="1.2"/>
        <polygon points="200,52 222,86 200,118 178,86" fill="#ffffff" opacity="0.72"/>
        <line x1="160" y1="86" x2="240" y2="86" stroke="#b5c9d6" stroke-width="1"/>
        <line x1="200" y1="52" x2="200" y2="120" stroke="#ffffff" stroke-width="1.4"/>
        <circle cx="176" cy="118" r="4" fill="url(#${uid}_metal)"/>
        <circle cx="224" cy="118" r="4" fill="url(#${uid}_metal)"/>
        <circle cx="164" cy="84" r="3.5" fill="url(#${uid}_metal)"/>
        <circle cx="236" cy="84" r="3.5" fill="url(#${uid}_metal)"/>
        <path d="M248 56 L252 66 L262 70 L252 74 L248 84 L244 74 L234 70 L244 66 Z" fill="#fffdf6" opacity="0.9"/>
      </svg>`;
  }

  if (kind === "jhumkas") {
    return `
      <svg viewBox="0 0 400 320" class="${extraClass}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="${uid}_bg" cx="50%" cy="45%" r="65%">
            <stop offset="0%" stop-color="#fbf9f6"/><stop offset="100%" stop-color="#e9e2d6"/>
          </radialGradient>
          <linearGradient id="${uid}_metal" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${m.c1}"/><stop offset="50%" stop-color="${m.c2}"/><stop offset="100%" stop-color="${m.c3}"/>
          </linearGradient>
        </defs>
        <rect width="400" height="320" fill="url(#${uid}_bg)"/>
        ${[135, 265].map(cx => `
          <ellipse cx="${cx}" cy="264" rx="44" ry="8" fill="#1b1c1a" opacity="0.08"/>
          <circle cx="${cx}" cy="84" r="18" fill="url(#${uid}_metal)" stroke="${m.c3}" stroke-width="1.5"/>
          <polygon points="${cx},72 ${cx+9},84 ${cx},96 ${cx-9},84" fill="#f7fbff" stroke="#b9c6cf" stroke-width="1"/>
          <path d="M${cx-42} 178 C${cx-42} 122, ${cx+42} 122, ${cx+42} 178 Z" fill="url(#${uid}_metal)" stroke="${m.c3}" stroke-width="1.5"/>
          <rect x="${cx-44}" y="176" width="88" height="10" rx="4" fill="url(#${uid}_metal)"/>
          ${[-30,-15,0,15,30].map(dx => `
            <line x1="${cx+dx}" y1="186" x2="${cx+dx}" y2="206" stroke="${m.c3}" stroke-width="1.5"/>
            <circle cx="${cx+dx}" cy="212" r="5.5" fill="#fffdf8" stroke="#d5cec2" stroke-width="1"/>
          `).join("")}
          <ellipse cx="${cx}" cy="154" rx="10" ry="13" fill="#2c6b4f" stroke="${m.c1}" stroke-width="1.5"/>
        `).join("")}
      </svg>`;
  }

  if (kind === "kada") {
    return `
      <svg viewBox="0 0 400 320" class="${extraClass}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="${uid}_bg" cx="50%" cy="45%" r="65%">
            <stop offset="0%" stop-color="#fbf9f6"/><stop offset="100%" stop-color="#eae2d5"/>
          </radialGradient>
          <linearGradient id="${uid}_metal" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${m.c1}"/><stop offset="50%" stop-color="${m.c2}"/><stop offset="100%" stop-color="${m.c3}"/>
          </linearGradient>
        </defs>
        <rect width="400" height="320" fill="url(#${uid}_bg)"/>
        <ellipse cx="200" cy="242" rx="115" ry="20" fill="#1b1c1a" opacity="0.09"/>
        <ellipse cx="200" cy="158" rx="105" ry="64" fill="none" stroke="url(#${uid}_metal)" stroke-width="26"/>
        <ellipse cx="200" cy="158" rx="92" ry="52" fill="none" stroke="${m.c1}" stroke-opacity="0.55" stroke-width="2"/>
        ${[132, 166, 200, 234, 268].map((x, idx) => `
          <rect x="${x-9}" y="${idx === 2 ? 206 : 202}" width="18" height="22" rx="4" fill="${idx % 2 === 0 ? '#2b6a4d' : '#962834'}" stroke="${m.c1}" stroke-width="1.5"/>
        `).join("")}
        <circle cx="200" cy="96" r="10" fill="#f7fbff" stroke="${m.c3}" stroke-width="2"/>
      </svg>`;
  }

  if (kind === "necklace") {
    return `
      <svg viewBox="0 0 400 320" class="${extraClass}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="${uid}_bg" cx="50%" cy="40%" r="70%">
            <stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#ece6db"/>
          </radialGradient>
          <linearGradient id="${uid}_metal" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${m.c1}"/><stop offset="50%" stop-color="${m.c2}"/><stop offset="100%" stop-color="${m.c3}"/>
          </linearGradient>
        </defs>
        <rect width="400" height="320" fill="url(#${uid}_bg)"/>
        <path d="M90 64 C115 224, 285 224, 310 64" fill="none" stroke="url(#${uid}_metal)" stroke-width="4"/>
        ${[-65,-45,-25,0,25,45,65].map((dx, i) => {
          const y = 188 - Math.abs(dx) * 0.55;
          const r = 7 - Math.abs(dx) * 0.03;
          return `<circle cx="${200+dx}" cy="${y}" r="${r}" fill="#ffffff" stroke="url(#${uid}_metal)" stroke-width="2.5"/>`;
        }).join("")}
        <polygon points="200,196 218,224 200,256 182,224" fill="#eef6fc" stroke="url(#${uid}_metal)" stroke-width="2.5"/>
        <polygon points="200,204 210,224 200,246 190,224" fill="#ffffff" opacity="0.85"/>
      </svg>`;
  }

  if (kind === "box") {
    return `
      <svg viewBox="0 0 400 280" class="${extraClass}" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="280" fill="#f2ede4"/>
        <ellipse cx="200" cy="236" rx="135" ry="14" fill="#1b1c1a" opacity="0.1"/>
        <rect x="85" y="102" width="230" height="122" rx="10" fill="#231c19" stroke="#c9a86a" stroke-width="2"/>
        <rect x="85" y="76" width="230" height="44" rx="8" fill="#322823" stroke="#e5c281" stroke-width="1.8"/>
        <rect x="184" y="76" width="32" height="148" fill="#c9a86a" opacity="0.88"/>
        <circle cx="200" cy="144" r="22" fill="#755a24" stroke="#ffdea4" stroke-width="2"/>
        <text x="200" y="150" text-anchor="middle" fill="#ffdea4" font-family="Georgia,serif" font-size="18" font-weight="bold">A</text>
      </svg>`;
  }

  if (kind === "atelier") {
    return `
      <svg viewBox="0 0 400 280" class="${extraClass}" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="280" fill="#f5efe4"/>
        <rect x="44" y="34" width="210" height="212" rx="4" fill="#fffdf9" stroke="#d0c5b5" stroke-width="1.5"/>
        <path d="M90 95 C115 170, 185 170, 210 95" fill="none" stroke="#c9a86a" stroke-width="3" stroke-dasharray="4 3"/>
        <circle cx="150" cy="150" r="14" fill="#2c6b4f" opacity="0.85"/>
        <circle cx="122" cy="140" r="8" fill="#e5c281" stroke="#755a24"/>
        <circle cx="178" cy="140" r="8" fill="#e5c281" stroke="#755a24"/>
        <text x="64" y="64" fill="#755a24" font-family="Georgia,serif" font-size="12" letter-spacing="2">JAIPUR ATELIER · PLATE IV</text>
        <circle cx="308" cy="138" r="46" fill="#231c19" stroke="#c9a86a" stroke-width="3"/>
        <polygon points="308,112 326,138 308,164 290,138" fill="#eef6fc" stroke="#e5c281" stroke-width="1.5"/>
        <line x1="276" y1="224" x2="360" y2="200" stroke="#755a24" stroke-width="5" stroke-linecap="round"/>
      </svg>`;
  }

  if (kind === "boutique") {
    return `
      <svg viewBox="0 0 460 280" class="${extraClass}" xmlns="http://www.w3.org/2000/svg">
        <rect width="460" height="280" fill="#efebe2"/>
        <path d="M0 90 L460 60 M0 190 L460 215 M130 0 L155 280 M310 0 L285 280" stroke="#dcd4c6" stroke-width="10"/>
        <path d="M180 0 L225 280" stroke="#c9a86a" stroke-width="2" stroke-dasharray="5 4" opacity="0.6"/>
        <rect x="36" y="36" width="84" height="44" rx="4" fill="#e3ded3"/>
        <rect x="330" y="130" width="94" height="58" rx="4" fill="#e3ded3"/>
        <circle cx="204" cy="136" r="24" fill="#755a24" opacity="0.18"/>
        <circle cx="204" cy="136" r="11" fill="#755a24" stroke="#ffffff" stroke-width="3"/>
        <rect x="224" y="114" width="152" height="44" rx="6" fill="#1b1c1a"/>
        <text x="238" y="133" fill="#ffdea4" font-family="sans-serif" font-size="10" font-weight="600" letter-spacing="1">AURELIA FLAGSHIP</text>
        <text x="238" y="148" fill="#eae8e5" font-family="sans-serif" font-size="10">Kala Ghoda · Rope Walk Ln</text>
      </svg>`;
  }

  // Default: 'choker' (Polki & Emerald Choker)
  return `
    <svg viewBox="0 0 400 320" class="${extraClass}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="${uid}_bg" cx="50%" cy="44%" r="68%">
          <stop offset="0%" stop-color="#fffdf9"/><stop offset="100%" stop-color="#e8e1d4"/>
        </radialGradient>
        <linearGradient id="${uid}_metal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${m.c1}"/><stop offset="50%" stop-color="${m.c2}"/><stop offset="100%" stop-color="${m.c3}"/>
        </linearGradient>
      </defs>
      ${transparentBg ? "" : `<rect width="400" height="320" fill="url(#${uid}_bg)"/><ellipse cx="200" cy="252" rx="115" ry="16" fill="#1b1c1a" opacity="0.08"/>`}
      <path d="M84 82 C110 198, 290 198, 316 82" fill="none" stroke="url(#${uid}_metal)" stroke-width="24" stroke-linecap="round"/>
      ${[-84,-56,-28,0,28,56,84].map(dx => {
        const y = 166 - (dx * dx) / 155;
        return `
          <rect x="${190+dx}" y="${y-10}" width="20" height="20" rx="5" fill="#f7fbff" stroke="url(#${uid}_metal)" stroke-width="3"/>
          <path d="M${200+dx} ${y+14} L${207+dx} ${y+32} Q${200+dx} ${y+40} ${193+dx} ${y+32} Z" fill="#236548" stroke="url(#${uid}_metal)" stroke-width="1.5"/>
        `;
      }).join("")}
    </svg>`;
}

function getProductVisualHTML(item, opts = {}) {
  const cls = opts.className || "w-full h-full object-cover";
  const tone = opts.metalTone || item.defaultTone || "22k";
  if (item.usePhoto && !opts.forceSvg) {
    const svgFallback = encodeURIComponent(getJewelryArtworkSVG(item.artKind, tone, "w-full h-full"));
    return `<img src="${LUXURY_IMG}" alt="${item.name}" class="${cls}" onerror="this.onerror=null;this.src='data:image/svg+xml;utf8,${svgFallback}';">`;
  }
  return getJewelryArtworkSVG(item.artKind, tone, cls);
}

const CATALOG = [
  {
    id: "p1",
    sku: "AUR-PK-104",
    name: "Noor Polki & Emerald Choker",
    collection: "Bridal Polki",
    metal: "22K Gold",
    defaultTone: "22k",
    purity: "916 BIS Hallmarked",
    grossWeight: 68.4,
    netGoldWeight: 52.1,
    stoneCarat: 16.3,
    stoneCost: 112000,
    makingPerGram: 980,
    gemstone: "Polki",
    occasion: "Bridal",
    artKind: "choker",
    usePhoto: true,
    rating: 4.9,
    reviewsCount: 48,
    stock: { Mumbai: 2, Delhi: 1, Jaipur: 2 },
    desc: "Uncut Syndicate Polki diamonds hand-set in 22K gold kundan bezels with Zambian emerald drops."
  },
  {
    id: "p2",
    sku: "AUR-SL-208",
    name: "Evara Cushion Solitaire Ring",
    collection: "Solitaire Vault",
    metal: "Platinum 950",
    defaultTone: "platinum",
    purity: "PT 950 · GIA VVS1",
    grossWeight: 6.8,
    netGoldWeight: 6.3,
    stoneCarat: 2.1,
    stoneCost: 395000,
    makingPerGram: 1650,
    gemstone: "Solitaire",
    occasion: "Engagement",
    artKind: "ring",
    usePhoto: false,
    rating: 5.0,
    reviewsCount: 61,
    stock: { Mumbai: 3, Delhi: 2, Jaipur: 1 },
    desc: "2.10ct D-color VVS1 GIA-certified cushion solitaire cradled in a whispered platinum cathedral gallery."
  },
  {
    id: "p3",
    sku: "AUR-PK-209",
    name: "Surya Polki & Pearl Jhumkas",
    collection: "Bridal Polki",
    metal: "22K Gold",
    defaultTone: "22k",
    purity: "916 BIS Hallmarked",
    grossWeight: 28.2,
    netGoldWeight: 22.4,
    stoneCarat: 5.8,
    stoneCost: 42000,
    makingPerGram: 940,
    gemstone: "Polki",
    occasion: "Festive",
    artKind: "jhumkas",
    usePhoto: false,
    rating: 4.9,
    reviewsCount: 39,
    stock: { Mumbai: 4, Delhi: 2, Jaipur: 3 },
    desc: "Sculpted heritage bell-jhumkas finished with Basra-style seed pearls and open-back kundan Polki."
  },
  {
    id: "p4",
    sku: "AUR-JD-311",
    name: "Maharani Hinged Jadau Kada",
    collection: "Heritage Jadau",
    metal: "22K Gold",
    defaultTone: "22k",
    purity: "916 BIS Hallmarked",
    grossWeight: 46.5,
    netGoldWeight: 38.0,
    stoneCarat: 8.5,
    stoneCost: 68000,
    makingPerGram: 1020,
    gemstone: "Emerald",
    occasion: "Bridal",
    artKind: "kada",
    usePhoto: false,
    rating: 4.8,
    reviewsCount: 22,
    stock: { Mumbai: 1, Delhi: 1, Jaipur: 2 },
    desc: "Hinged royal wrist cuff featuring alternate Burmese ruby & Zambian emerald cabochons with meenakari interior."
  },
  {
    id: "p5",
    sku: "AUR-FN-402",
    name: "Aria Floating Diamond Necklace",
    collection: "Contemporary 18K",
    metal: "18K Rose Gold",
    defaultTone: "rose",
    purity: "750 BIS · IGI EF-VVS",
    grossWeight: 18.4,
    netGoldWeight: 16.9,
    stoneCarat: 3.4,
    stoneCost: 148000,
    makingPerGram: 1180,
    gemstone: "Solitaire",
    occasion: "Cocktail",
    artKind: "necklace",
    usePhoto: false,
    rating: 4.9,
    reviewsCount: 34,
    stock: { Mumbai: 5, Delhi: 3, Jaipur: 2 },
    desc: "Articulated 18K rose gold collar punctuated by bezel-set brilliant diamonds and a pear-cut drop."
  },
  {
    id: "p6",
    sku: "AUR-SL-519",
    name: "Zoya Emerald & Diamond Halo Ring",
    collection: "Solitaire Vault",
    metal: "18K Gold",
    defaultTone: "18k",
    purity: "750 BIS · IGI Certified",
    grossWeight: 7.4,
    netGoldWeight: 6.2,
    stoneCarat: 1.85,
    stoneCost: 175000,
    makingPerGram: 1250,
    gemstone: "Emerald",
    occasion: "Cocktail",
    artKind: "ring",
    usePhoto: false,
    rating: 4.8,
    reviewsCount: 19,
    stock: { Mumbai: 2, Delhi: 2, Jaipur: 1 },
    desc: "Octagonal step-cut emerald framed by micropavé F-G VVS diamonds in warm 18K champagne gold."
  }
];

const SECTIONS = [
  {
    id: "section-1",
    shortLabel: "S1 Discovery",
    title: "SECTION 1 — STOREFRONT / HOMEPAGE & DISCOVERY",
    filterGroup: "Storefront",
    features: [
      { id: "s1-1", code: "S1·01", icon: "web", name: "Luxury homepage with hero banner/video", desc: "Editorial full-bleed campaign showcase with curated collection entry points.", cat: "Storefront" },
      { id: "s1-2", code: "S1·02", icon: "collections_bookmark", name: "Featured collections", desc: "Curated bridal, heirloom polki, and contemporary diamond capsule grids.", cat: "Storefront" },
      { id: "s1-3", code: "S1·03", icon: "manage_search", name: "Product search with suggestions", desc: "Instant typeahead with gemstone, metal, and SKU visual suggestions.", cat: "Storefront" },
      { id: "s1-4", code: "S1·04", icon: "tune", name: "Filters: price, metal, gemstone, color, size and occasion", desc: "Multi-faceted editorial sidebar filtering with live inventory counts.", cat: "Storefront" },
      { id: "s1-5", code: "S1·05", icon: "smartphone", name: "Mobile responsive design", desc: "Touch-optimized luxury browsing across smartphone and tablet viewports.", cat: "Storefront" },
      { id: "s1-6", code: "S1·06", icon: "travel_explore", name: "SEO-friendly pages", desc: "Structured schema markup, clean URLs, and live SERP metadata control.", cat: "Storefront" },
      { id: "s1-7", code: "S1·07", icon: "bolt", name: "Fast loading and image optimization", desc: "Next-gen WebP/AVIF delivery with progressive blur-up for macro jewelry shots.", cat: "Storefront" },
      { id: "s1-8", code: "S1·08", icon: "currency_exchange", name: "Multi-language and multi-currency", desc: "Seamless switching between INR, USD, AED, GBP and regional languages.", cat: "Storefront" }
    ]
  },
  {
    id: "section-2",
    shortLabel: "S2 Product",
    title: "SECTION 2 — STOREFRONT / PRODUCT EXPERIENCE",
    filterGroup: "Storefront",
    features: [
      { id: "s2-1", code: "S2·01", icon: "360", name: "Product gallery with zoom, 360-degree view and videos", desc: "Interactive loupe zoom, 360° turntable spin, and atelier craftsmanship reel.", cat: "Storefront" },
      { id: "s2-2", code: "S2·02", icon: "scale", name: "Product details: purity, weight and dimensions", desc: "Transparent breakdown of gross weight, net gold weight, making charge & GST.", cat: "Storefront" },
      { id: "s2-3", code: "S2·03", icon: "verified", name: "Certification and care guide", desc: "IGI, GIA, and BIS Hallmark HUID verification alongside longevity care.", cat: "Storefront" },
      { id: "s2-4", code: "S2·04", icon: "palette", name: "Metal options: 18K gold, 22K gold, platinum, rose gold and white gold", desc: "Interactive alloy swatches updating jewelry finish, weight, and live pricing.", cat: "Storefront" },
      { id: "s2-5", code: "S2·05", icon: "straighten", name: "Ring-size guide and size selector", desc: "Calibrated millimeter ring slider converting Indian, US, UK & EU sizes live.", cat: "Storefront" },
      { id: "s2-6", code: "S2·06", icon: "favorite", name: "Wishlist and favorites", desc: "Private curation boards for bridal trousseaus and shareable gifting lists.", cat: "Storefront" },
      { id: "s2-7", code: "S2·07", icon: "star_rate", name: "Customer reviews and ratings", desc: "Verified patron testimonials with craftsmanship breakdown and occasion tags.", cat: "Storefront" },
      { id: "s2-8", code: "S2·08", icon: "redeem", name: "Gift packaging and personalized message", desc: "Signature teak-velvet presentation boxes with handwritten calligraphy notes.", cat: "Storefront" }
    ]
  },
  {
    id: "section-3",
    shortLabel: "S3 Commerce",
    title: "SECTION 3 — STOREFRONT / COMMERCE & SUPPORT",
    filterGroup: "Storefront",
    features: [
      { id: "s3-1", code: "S3·01", icon: "shopping_bag", name: "Add to cart and buy now", desc: "Live stateful jewel bag with insured delivery summary and express checkout.", cat: "Storefront" },
      { id: "s3-2", code: "S3·02", icon: "lock", name: "Secure checkout", desc: "Encrypted multi-step checkout synced to your active bag and armored delivery.", cat: "Storefront" },
      { id: "s3-3", code: "S3·03", icon: "vpn_key", name: "Guest checkout and account login", desc: "Frictionless WhatsApp/SMS OTP login or discreet guest purchasing.", cat: "Storefront" },
      { id: "s3-4", code: "S3·04", icon: "qr_code_scanner", name: "UPI, cards, net banking, wallets and COD", desc: "Complete Indian payment rails with instant bank-grade verification.", cat: "Storefront" },
      { id: "s3-5", code: "S3·05", icon: "calendar_month", name: "EMI and payment plans", desc: "Interactive zero-cost EMI & down-payment calculator for bridal pieces.", cat: "Storefront" },
      { id: "s3-6", code: "S3·06", icon: "pin_drop", name: "Pincode delivery checker", desc: "Real-time serviceability and armored Sequel/Brinks transit time by pincode.", cat: "Storefront" },
      { id: "s3-7", code: "S3·07", icon: "local_shipping", name: "Order tracking", desc: "Live milestone tracking from Jaipur karigar bench to sealed armored delivery.", cat: "Storefront" },
      { id: "s3-8", code: "S3·08", icon: "assignment_return", name: "Shipping, returns and exchange policy", desc: "Transparent 15-day exchange, lifetime buyback, and insured transit terms.", cat: "Storefront" },
      { id: "s3-9", code: "S3·09", icon: "confirmation_number", name: "Coupon and discount system", desc: "Apply live privilege codes and making-charge waivers straight to your bag.", cat: "Storefront" },
      { id: "s3-10", code: "S3·10", icon: "card_giftcard", name: "Gift cards", desc: "Digital and physical gold-embossed Aurelia privilege gift cards.", cat: "Storefront" }
    ]
  },
  {
    id: "section-4",
    shortLabel: "S4 Retention",
    title: "SECTION 4 — STOREFRONT / RELATIONSHIP & RETENTION",
    filterGroup: "Storefront",
    features: [
      { id: "s4-1", code: "S4·01", icon: "draw", name: "Custom jewelry request", desc: "Live bespoke commission configurator with metal, gemstone, and budget.", cat: "Storefront" },
      { id: "s4-2", code: "S4·02", icon: "event_available", name: "Book appointment with jewelry consultant", desc: "Interactive boutique or video-call scheduling with master gemologists.", cat: "Storefront" },
      { id: "s4-3", code: "S4·03", icon: "support_agent", name: "WhatsApp and chat support", desc: "Interactive concierge chat for sizing, bespoke styling, and order status.", cat: "Storefront" },
      { id: "s4-4", code: "S4·04", icon: "storefront", name: "Store locator", desc: "Interactive flagship boutique finder across Mumbai, Delhi, and Jaipur.", cat: "Storefront" },
      { id: "s4-5", code: "S4·05", icon: "mail", name: "Newsletter subscription", desc: "Discreet invitations to trunk shows and private archive releases.", cat: "Storefront" },
      { id: "s4-6", code: "S4·06", icon: "notifications_active", name: "New arrival and sale alerts", desc: "Automated WhatsApp and email alerts for back-in-stock heirlooms.", cat: "Storefront" },
      { id: "s4-7", code: "S4·07", icon: "photo_library", name: "Instagram and social gallery", desc: "Shoppable editorial lookbook featuring real brides and patrons.", cat: "Storefront" },
      { id: "s4-8", code: "S4·08", icon: "workspace_premium", name: "Loyalty and VIP membership", desc: "Aurelia Privé tier explorer with annual polishing & trunk previews.", cat: "Storefront" }
    ]
  },
  {
    id: "section-5",
    shortLabel: "S5 Brand",
    title: "SECTION 5 — LUXURY BRAND / BRAND STORYTELLING",
    filterGroup: "Luxury Brand",
    features: [
      { id: "s5-1", code: "S5·01", icon: "history_edu", name: "Brand story and craftsmanship", desc: "Heritage narrative celebrating Jaipur karigars and generational artistry.", cat: "Luxury Brand" },
      { id: "s5-2", code: "S5·02", icon: "handyman", name: "Made-to-order section", desc: "Dedicated atelier workflow for handcrafted, non-mass-produced pieces.", cat: "Luxury Brand" },
      { id: "s5-3", code: "S5·03", icon: "diamond", name: "Diamond education guide", desc: "Interactive 4Cs simulator for Cut, Clarity, Color, and Carat proportions.", cat: "Luxury Brand" },
      { id: "s5-4", code: "S5·04", icon: "cleaning_services", name: "Jewelry care and maintenance guide", desc: "Interactive care rituals for Polki, Zambian emeralds, pearls, and 22K gold.", cat: "Luxury Brand" },
      { id: "s5-5", code: "S5·05", icon: "verified_user", name: "Certification showcase", desc: "Digital vault & live HUID checker for BIS Hallmark, IGI, and GIA authenticity.", cat: "Luxury Brand" },
      { id: "s5-6", code: "S5·06", icon: "stars", name: "Celebrity and influencer collection", desc: "Red-carpet appearances and shoppable editorial collaborations.", cat: "Luxury Brand" },
      { id: "s5-7", code: "S5·07", icon: "visibility", name: "Private viewing request", desc: "Home or suite-level private trunk viewing for high-jewelry collectors.", cat: "Luxury Brand" },
      { id: "s5-8", code: "S5·08", icon: "diversity_1", name: "Bridal consultation", desc: "Curated trousseau planning aligned to wedding ceremonies and outfits.", cat: "Luxury Brand" },
      { id: "s5-9", code: "S5·09", icon: "edit_note", name: "Personalization and engraving", desc: "Live custom monogramming, calligraphy styles, and inner-band preview.", cat: "Luxury Brand" },
      { id: "s5-10", code: "S5·10", icon: "military_tech", name: "Limited-edition collection labels", desc: "Numbered edition certificates for rare, one-of-a-kind gemstone suites.", cat: "Luxury Brand" },
      { id: "s5-11", code: "S5·11", icon: "inventory_2", name: "Premium packaging showcase", desc: "Unboxing experience featuring handcrafted teak and champagne-suede cases.", cat: "Luxury Brand" }
    ]
  },
  {
    id: "section-6",
    shortLabel: "S6 Admin Catalog",
    title: "SECTION 6 — ADMIN PANEL / OPERATIONS & CATALOG",
    filterGroup: "Admin Panel",
    features: [
      { id: "s6-1", code: "S6·01", icon: "add_box", name: "Add, edit and delete products", desc: "Interactive catalog CRUD manager with SKU, purity, and gemstone metadata.", cat: "Admin Panel" },
      { id: "s6-2", code: "S6·02", icon: "warehouse", name: "Manage inventory and stock", desc: "Real-time vault tracking across Mumbai, Delhi, and Jaipur flagships.", cat: "Admin Panel" },
      { id: "s6-3", code: "S6·03", icon: "receipt_long", name: "Manage orders and customers", desc: "Live order stage updater with VIP patron purchase history.", cat: "Admin Panel" },
      { id: "s6-4", code: "S6·04", icon: "price_change", name: "Product variants and pricing", desc: "Automated gold-rate sync engine updating 18K, 22K & Platinum prices live.", cat: "Admin Panel" },
      { id: "s6-5", code: "S6·05", icon: "sell", name: "Coupon management", desc: "Create and toggle percentage, flat-value, or making-charge privilege codes.", cat: "Admin Panel" },
      { id: "s6-6", code: "S6·06", icon: "edit_calendar", name: "Appointment management", desc: "Boutique calendar assignment for gemologists and bridal stylists.", cat: "Admin Panel" },
      { id: "s6-7", code: "S6·07", icon: "rate_review", name: "Review moderation", desc: "Approve, feature, and respond to verified patron reviews live.", cat: "Admin Panel" },
      { id: "s6-8", code: "S6·08", icon: "view_carousel", name: "Homepage banner management", desc: "Schedule seasonal campaign heroes and toggle active storefront slots.", cat: "Admin Panel" }
    ]
  },
  {
    id: "section-7",
    shortLabel: "S7 Insights",
    title: "SECTION 7 — ADMIN PANEL / INSIGHTS & SETTINGS",
    filterGroup: "Admin Panel",
    features: [
      { id: "s7-1", code: "S7·01", icon: "monitoring", name: "Sales analytics", desc: "Executive revenue chart, category mix breakdown, and conversion metrics.", cat: "Admin Panel" },
      { id: "s7-2", code: "S7·02", icon: "remove_shopping_cart", name: "Abandoned cart tracking", desc: "Recover high-value carts with 1-click concierge WhatsApp nudges.", cat: "Admin Panel" },
      { id: "s7-3", code: "S7·03", icon: "chat", name: "Customer WhatsApp and email notifications", desc: "Automated crafting, hallmarking, and dispatch template tester.", cat: "Admin Panel" },
      { id: "s7-4", code: "S7·04", icon: "code", name: "SEO metadata management", desc: "Per-page title, description, canonical URL & JSON-LD schema control.", cat: "Admin Panel" },
      { id: "s7-5", code: "S7·05", icon: "receipt", name: "Tax, shipping and payment settings", desc: "3% jewelry GST engine, armored courier insurance & UPI/gateway keys.", cat: "Admin Panel" },
      { id: "s7-6", code: "S7·06", icon: "security", name: "SSL, security and fraud protection", desc: "256-bit encryption, 3DS2 verification & ₹5L+ video KYC screening.", cat: "Admin Panel" }
    ]
  },
  {
    id: "section-8",
    shortLabel: "S8 Pages",
    title: "SECTION 8 — RECOMMENDED PAGES",
    filterGroup: "Recommended Pages",
    features: [
      { id: "s8-1", code: "S8·01", icon: "home", name: "Home", desc: "Primary editorial storefront and brand campaign showcase.", cat: "Recommended Pages" },
      { id: "s8-2", code: "S8·02", icon: "shopping_basket", name: "Shop", desc: "Complete catalog with multi-faceted gemstone and metal filters.", cat: "Recommended Pages" },
      { id: "s8-3", code: "S8·03", icon: "grid_view", name: "Collections", desc: "Curated capsules including Bridal, Polki, and Solitaire.", cat: "Recommended Pages" },
      { id: "s8-4", code: "S8·04", icon: "pageview", name: "Product details", desc: "Immersive product page with 360° view, purity breakdown, and sizing.", cat: "Recommended Pages" },
      { id: "s8-5", code: "S8·05", icon: "groups", name: "About us", desc: "Brand heritage since 1998, ethos, and atelier leadership.", cat: "Recommended Pages" },
      { id: "s8-6", code: "S8·06", icon: "architecture", name: "Our craftsmanship", desc: "Step-by-step Jaipur karigar gouache, ghaat, and kundan setting process.", cat: "Recommended Pages" },
      { id: "s8-7", code: "S8·07", icon: "diamond", name: "Bridal", desc: "Dedicated wedding ceremony suite: Mehndi, Sangeet, Pheras & Reception.", cat: "Recommended Pages" },
      { id: "s8-8", code: "S8·08", icon: "design_services", name: "Custom jewelry", desc: "Bespoke commission intake and design consultation.", cat: "Recommended Pages" },
      { id: "s8-9", code: "S8·09", icon: "calendar_today", name: "Book appointment", desc: "Private boutique or virtual gemologist scheduling.", cat: "Recommended Pages" },
      { id: "s8-10", code: "S8·10", icon: "menu_book", name: "Journal and blog", desc: "Interactive editorial essays on Polki heritage, emeralds, and styling.", cat: "Recommended Pages" },
      { id: "s8-11", code: "S8·11", icon: "call", name: "Contact", desc: "Concierge desk, flagship addresses, and direct inquiry channel.", cat: "Recommended Pages" },
      { id: "s8-12", code: "S8·12", icon: "quiz", name: "FAQ", desc: "Interactive searchable Q&A on hallmarking, armored transit & buyback.", cat: "Recommended Pages" },
      { id: "s8-13", code: "S8·13", icon: "local_mall", name: "Shipping and returns", desc: "Armored transit timelines and 15-day exchange policy.", cat: "Recommended Pages" },
      { id: "s8-14", code: "S8·14", icon: "privacy_tip", name: "Privacy policy", desc: "Patron data protection, discreet billing, and privacy commitments.", cat: "Recommended Pages" },
      { id: "s8-15", code: "S8·15", icon: "gavel", name: "Terms", desc: "Terms of sale, bespoke commissions, and lifetime warranty.", cat: "Recommended Pages" },
      { id: "s8-16", code: "S8·16", icon: "shopping_cart", name: "Cart", desc: "Jewel bag summary with gift packaging and promo codes.", cat: "Recommended Pages" },
      { id: "s8-17", code: "S8·17", icon: "payments", name: "Checkout", desc: "Secure multi-step payment and insured armored delivery.", cat: "Recommended Pages" },
      { id: "s8-18", code: "S8·18", icon: "login", name: "Login", desc: "OTP and passwordless patron account access.", cat: "Recommended Pages" },
      { id: "s8-19", code: "S8·19", icon: "bookmarks", name: "Wishlist", desc: "Saved heirlooms and shareable bridal wishlists.", cat: "Recommended Pages" },
      { id: "s8-20", code: "S8·20", icon: "route", name: "Order tracking", desc: "Live crafting and armored courier status tracker.", cat: "Recommended Pages" }
    ]
  },
  {
    id: "section-9",
    shortLabel: "S9 Innovations",
    title: "SECTION 9 — NEXT-GEN ATELIER & AI INNOVATIONS (NEW ADDITIONS)",
    filterGroup: "Innovations",
    features: [
      { id: "s9-1", code: "S9·01", icon: "view_in_ar", name: "Virtual AR Try-On Studio", desc: "Live wrist, finger & neckline jewelry placement with scale and skin-tone lighting.", cat: "Innovations", isNew: true },
      { id: "s9-2", code: "S9·02", icon: "lock_clock", name: "48-Hour Gold Rate Price Lock", desc: "Freeze today's 22K gold rate with a 10% refundable reservation before wedding shopping.", cat: "Innovations", isNew: true },
      { id: "s9-3", code: "S9·03", icon: "balance", name: "Old Gold Exchange & Purity Estimator", desc: "Instant meltdown valuation calculator for upgrading heirloom gold into new pieces.", cat: "Innovations", isNew: true },
      { id: "s9-4", code: "S9·04", icon: "qr_code_2", name: "Heirloom Provenance Digital Passport", desc: "Tamper-proof certificate tracking mine origin, karigar sign-off, HUID & ownership.", cat: "Innovations", isNew: true },
      { id: "s9-5", code: "S9·05", icon: "auto_awesome", name: "AI Bridal Ensemble & Trousseau Stylist", desc: "Matches lehenga hue and blouse neckline to tailored Polki, Jadau, and Solitaire suites.", cat: "Innovations", isNew: true },
      { id: "s9-6", code: "S9·06", icon: "videocam", name: "Live Vault Macro Video Concierge", desc: "Private encrypted vault stream with daylight/candlelight toggles for remote NRI buyers.", cat: "Innovations", isNew: true }
    ]
  }
];

const ALL_FEATURES = SECTIONS.flatMap(s => s.features);

// Shared Stateful Application Store
const AURELIA_STATE = {
  goldRate24k: 7840,
  currency: "INR",
  language: "EN",
  shortlistOnly: false,
  shortlist: new Set(JSON.parse(localStorage.getItem("aurelia_scope_v2") || "[]")),
  wishlist: ["p1", "p3"],
  cart: [
    { productId: "p1", qty: 1, metalTone: "22k", size: "Standard (16 in)", giftWrap: true, giftNote: "" }
  ],
  appliedCoupon: null,
  coupons: [
    { code: "PRIVE2025", label: "Zero Making Charge Privilege", type: "flat", value: 25000, active: true },
    { code: "BRIDAL10", label: "10% Trousseau Privilege", type: "percent", value: 10, active: true },
    { code: "DIWALI5", label: "5% Festive Gold Privilege", type: "percent", value: 5, active: false }
  ],
  orders: [
    { id: "#AUR-8842", patron: "Rhea Kapoor", item: "Noor Polki & Emerald Choker", amount: 485000, status: "Armored Transit" },
    { id: "#AUR-8841", patron: "Ananya Singhania", item: "Surya Polki & Pearl Jhumkas", amount: 195000, status: "BIS Hallmarking" },
    { id: "#AUR-8840", patron: "Vikram Malhotra", item: "Evara Cushion Solitaire Ring", amount: 462000, status: "In Crafting" }
  ],
  appointments: [
    { id: "APT-1", patron: "Ananya Singhania", city: "Mumbai · Kala Ghoda", service: "Bridal Trousseau Styling", date: "2026-12-18", slot: "03:00 PM", stylist: "Meera Rathore, GIA GG", status: "Confirmed" },
    { id: "APT-2", patron: "Rhea Kapoor", city: "Virtual Private Suite", service: "Polki Vault Viewing", date: "2026-12-19", slot: "05:30 PM", stylist: "Aarav Sethi", status: "Pending" }
  ],
  reviews: [
    { id: "REV-1", patron: "Meera Kapoor", city: "Mumbai", item: "Noor Polki Choker", rating: 5, text: "Museum-grade uncut Polki setting. Wore it for my Sangeet and the emerald drops caught every warm light.", status: "Published" },
    { id: "REV-2", patron: "Divya Oberoi", city: "New Delhi", item: "Evara Cushion Solitaire Ring", rating: 5, text: "The GIA laser inscription and live vault macro stream gave us complete confidence ordering remotely.", status: "Pending" }
  ],
  banners: [
    { id: "BN-1", title: "The Jaipur Polki Suite", tag: "AUTUMN / WINTER ARCHIVE", active: true, slot: "Primary Hero" },
    { id: "BN-2", title: "Evara Solitaire Vault", tag: "GIA CERTIFIED CAPSULE", active: false, slot: "Secondary Hero" }
  ],
  abandonedCarts: [
    { id: "AC-1", patron: "Niharika Deshmukh", phone: "+91 98204 11890", item: "Maharani Hinged Jadau Kada", value: 340000, hoursAgo: 4, nudged: false },
    { id: "AC-2", patron: "Kabir & Tara Bedi", phone: "+91 98111 77420", item: "Evara Cushion Solitaire Ring", value: 462000, hoursAgo: 11, nudged: false }
  ],
  activeModalId: null
};

function getGoldRates() {
  const r24 = AURELIA_STATE.goldRate24k;
  return {
    r24,
    r22: Math.round(r24 * 0.916),
    r18: Math.round(r24 * 0.75)
  };
}

function calcPieceBreakdown(item, metalToneKey) {
  const rates = getGoldRates();
  const tone = METAL_TONES[metalToneKey || item.defaultTone] || METAL_TONES["22k"];
  const ratePerGram = (metalToneKey === "22k" || (!metalToneKey && item.defaultTone === "22k"))
    ? rates.r22
    : Math.round(rates.r18 * (tone.mult / 0.85));
  const metalCost = Math.round(item.netGoldWeight * ratePerGram);
  const makingCost = Math.round(item.netGoldWeight * item.makingPerGram);
  const stoneCost = item.stoneCost;
  const subtotal = metalCost + makingCost + stoneCost;
  const gst = Math.round(subtotal * 0.03);
  return { ratePerGram, metalCost, makingCost, stoneCost, subtotal, gst, totalWithGst: subtotal + gst };
}

function calcPiecePrice(item, metalToneKey) {
  return calcPieceBreakdown(item, metalToneKey).subtotal;
}

function formatPrice(inrAmount, overrideCurrency) {
  const currKey = overrideCurrency || AURELIA_STATE.currency || "INR";
  const cfg = CURRENCY_CONFIG[currKey] || CURRENCY_CONFIG.INR;
  const converted = Math.round(inrAmount * cfg.rate);
  return `${cfg.symbol}${converted.toLocaleString(cfg.locale)}`;
}

function getCatalogProduct(id) {
  return CATALOG.find(p => p.id === id) || CATALOG[0];
}

function getCartTotals() {
  const subtotal = AURELIA_STATE.cart.reduce((sum, line) => {
    const p = getCatalogProduct(line.productId);
    return sum + calcPiecePrice(p, line.metalTone) * line.qty;
  }, 0);

  let discount = 0;
  if (AURELIA_STATE.appliedCoupon) {
    const c = AURELIA_STATE.coupons.find(x => x.code === AURELIA_STATE.appliedCoupon && x.active);
    if (c) {
      discount = c.type === "flat" ? c.value : Math.round((subtotal * c.value) / 100);
    }
  }
  const discounted = Math.max(0, subtotal - discount);
  const gst = Math.round(discounted * 0.03);
  return { subtotal, discount, gst, total: discounted + gst };
}
