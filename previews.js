/**
 * AURELIA Digital Blueprint — Interactive Feature Previews (All 85 Features)
 */

// Transient UI state inside modal interactions
const MODAL_UI = {
  heroIndex: 0,
  searchQuery: "",
  filterMetal: "All",
  filterGem: "All",
  filterOccasion: "All",
  filterMaxPrice: 600000,
  galleryProductId: "p1",
  galleryMode: "photo", // photo | spin | video
  spinAngle: 25,
  selectedTone: "22k",
  ringDiameterMm: 16.5,
  emiMonths: 6,
  emiDownPct: 20,
  pincodeInput: "400001",
  giftAmount: 50000,
  giftTheme: "obsidian",
  bespokeType: "choker",
  bespokeTone: "22k",
  bespokeGem: "Uncut Polki & Zambian Emerald",
  bespokeBudget: "₹4,50,000 – ₹6,00,000",
  chatMessages: [
    { from: "concierge", text: "Namaste! Welcome to the Aurelia Private Desk. Ask about custom emerald drops, sizing, or home vault trials." },
    { from: "user", text: "Can I customize the emerald drop length on the Noor Choker?" },
    { from: "concierge", text: "Yes — our Jaipur atelier can shorten or lengthen drops by 6mm at zero additional crafting fee within 14 days." }
  ],
  diamondCarat: 1.8,
  diamondColor: "E",
  diamondClarity: "VVS1",
  diamondCut: "Ideal",
  engravingText: "A & V · 12.12.26",
  engravingStyle: "italic",
  priveTier: "patron",
  activeJournalIdx: 0,
  bridalCeremony: "Pheras",
  faqSearch: "",
  // Section 9 Interactive Lab State
  arPiece: "ring",
  arScale: 100,
  arSkinTone: "#d8ad8a",
  lockBudget: 500000,
  lockActive: false,
  lockSimDelta: 350,
  oldGoldGrams: 24,
  oldGoldKarat: 22,
  aiLehenga: "Crimson Velvet",
  aiNeckline: "Deep Sweetheart",
  vaultLighting: "daylight"
};

function rerenderCurrentModal() {
  if (!AURELIA_STATE.activeModalId) return;
  const feature = ALL_FEATURES.find(f => f.id === AURELIA_STATE.activeModalId);
  if (!feature) return;
  document.getElementById("modal-body").innerHTML = getPreviewHTML(feature);
}

// ---------- Interactive Modal Actions ----------
window.setPreviewProp = function (prop, val) {
  MODAL_UI[prop] = val;
  rerenderCurrentModal();
};

window.setGlobalCurrency = function (curr) {
  AURELIA_STATE.currency = curr;
  showToast(`Switched live pricing to ${CURRENCY_CONFIG[curr].label}`);
  rerenderCurrentModal();
};

window.setGlobalGoldRate = function (newRate24k) {
  const clamped = Math.max(5500, Math.min(12000, Number(newRate24k) || 7840));
  AURELIA_STATE.goldRate24k = clamped;
  syncHeaderState();
  rerenderCurrentModal();
};

window.addToCart = function (productId, toneOverride) {
  const p = getCatalogProduct(productId);
  const tone = toneOverride || p.defaultTone || "22k";
  const existing = AURELIA_STATE.cart.find(c => c.productId === productId && c.metalTone === tone);
  if (existing) {
    existing.qty += 1;
  } else {
    AURELIA_STATE.cart.push({ productId, qty: 1, metalTone: tone, size: "Standard", giftWrap: true, giftNote: "" });
  }
  syncHeaderState();
  showToast(`Added ${p.name} (${METAL_TONES[tone].label}) to Jewel Bag`);
  rerenderCurrentModal();
};

window.updateCartQty = function (idx, delta) {
  const item = AURELIA_STATE.cart[idx];
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) AURELIA_STATE.cart.splice(idx, 1);
  syncHeaderState();
  rerenderCurrentModal();
};

window.toggleWishlistItem = function (productId) {
  const idx = AURELIA_STATE.wishlist.indexOf(productId);
  const p = getCatalogProduct(productId);
  if (idx >= 0) {
    AURELIA_STATE.wishlist.splice(idx, 1);
    showToast(`Removed ${p.name} from Wishlist`);
  } else {
    AURELIA_STATE.wishlist.push(productId);
    showToast(`Saved ${p.name} to Bridal Wishlist`);
  }
  syncHeaderState();
  rerenderCurrentModal();
};

window.applyCouponCode = function (codeInput) {
  const code = (codeInput || "").trim().toUpperCase();
  const found = AURELIA_STATE.coupons.find(c => c.code === code && c.active);
  if (found) {
    AURELIA_STATE.appliedCoupon = found.code;
    showToast(`Privilege code ${found.code} applied`);
  } else {
    showToast("Code inactive or unrecognized. Try PRIVE2025 or BRIDAL10");
  }
  rerenderCurrentModal();
};

window.sendChatReply = function (customMsg) {
  const input = document.getElementById("concierge-chat-input");
  const text = (customMsg !== undefined ? customMsg : (input ? input.value : "")).trim();
  if (!text) return;
  MODAL_UI.chatMessages.push({ from: "user", text });
  let reply = "Our Senior Gemologist Meera Rathore has received your note and will share live vault macro shots shortly.";
  if (text.toLowerCase().includes("igi") || text.toLowerCase().includes("cert")) {
    reply = "Every solitaire & Polki piece includes laser-inscribed IGI/GIA certification and BIS 916 HUID verification.";
  } else if (text.toLowerCase().includes("trial") || text.toLowerCase().includes("home")) {
    reply = "Complimentary armed-escort home viewings are available in Mumbai, Delhi NCR, and Jaipur for carts above ₹3,00,000.";
  } else if (text.toLowerCase().includes("size") || text.toLowerCase().includes("ring")) {
    reply = "We ship a complimentary calibrated ring sizer kit within 24 hours, and offer one free lifetime resize.";
  }
  MODAL_UI.chatMessages.push({ from: "concierge", text: reply });
  rerenderCurrentModal();
};

window.bookAppointmentSubmit = function () {
  const patron = document.getElementById("apt-patron")?.value || "Patron";
  const city = document.getElementById("apt-city")?.value || "Mumbai · Kala Ghoda";
  const service = document.getElementById("apt-service")?.value || "Bridal Consultation";
  const date = document.getElementById("apt-date")?.value || "2026-12-20";
  const slot = document.getElementById("apt-slot")?.value || "03:00 PM";
  AURELIA_STATE.appointments.unshift({
    id: `APT-${AURELIA_STATE.appointments.length + 1}`,
    patron, city, service, date, slot, stylist: "Meera Rathore, GIA GG", status: "Confirmed"
  });
  showToast(`Private appointment confirmed for ${date} at ${slot}`);
  rerenderCurrentModal();
};

window.placeSecureOrder = function () {
  if (AURELIA_STATE.cart.length === 0) {
    showToast("Your Jewel Bag is empty — add a piece first.");
    return;
  }
  const totals = getCartTotals();
  const firstProd = getCatalogProduct(AURELIA_STATE.cart[0].productId);
  const newOrderId = `#AUR-${8843 + AURELIA_STATE.orders.length}`;
  AURELIA_STATE.orders.unshift({
    id: newOrderId,
    patron: document.getElementById("chk-name")?.value || "Rhea Kapoor",
    item: `${firstProd.name}${AURELIA_STATE.cart.length > 1 ? ` + ${AURELIA_STATE.cart.length - 1} more` : ""}`,
    amount: totals.total,
    status: "Confirmed · Preparing Craft"
  });
  showToast(`Order ${newOrderId} confirmed with insured transit!`);
  rerenderCurrentModal();
};

window.submitNewCatalogProduct = function () {
  const name = document.getElementById("adm-prod-name")?.value.trim();
  const col = document.getElementById("adm-prod-col")?.value || "Bridal Polki";
  const weight = parseFloat(document.getElementById("adm-prod-wt")?.value) || 24.5;
  const stoneCost = parseInt(document.getElementById("adm-prod-stone")?.value, 10) || 65000;
  if (!name) return showToast("Enter a piece title first");
  CATALOG.unshift({
    id: "p" + (CATALOG.length + 1),
    sku: `AUR-NW-${100 + CATALOG.length}`,
    name,
    collection: col,
    metal: "22K Gold",
    defaultTone: "22k",
    purity: "916 BIS Hallmarked",
    grossWeight: +(weight * 1.18).toFixed(1),
    netGoldWeight: weight,
    stoneCarat: 4.2,
    stoneCost,
    makingPerGram: 980,
    gemstone: "Polki",
    occasion: "Bridal",
    artKind: "choker",
    usePhoto: false,
    rating: 5.0,
    reviewsCount: 1,
    stock: { Mumbai: 2, Delhi: 1, Jaipur: 2 },
    desc: "Newly curated Aurelia archive piece added via Catalog Admin."
  });
  showToast(`Published "${name}" to live storefront catalog`);
  rerenderCurrentModal();
};

window.adjustStoreStock = function (prodId, city, delta) {
  const p = getCatalogProduct(prodId);
  p.stock[city] = Math.max(0, (p.stock[city] || 0) + delta);
  rerenderCurrentModal();
};

window.updateOrderStatus = function (orderIdx, newStatus) {
  if (AURELIA_STATE.orders[orderIdx]) {
    AURELIA_STATE.orders[orderIdx].status = newStatus;
    showToast(`Order ${AURELIA_STATE.orders[orderIdx].id} → ${newStatus}`);
  }
};

window.handleLoupeMove = function (e, container) {
  const lens = container.querySelector(".loupe-lens");
  const img = container.querySelector("img");
  if (!lens || !img) return;
  const rect = container.getBoundingClientRect();
  const x = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
  const y = Math.max(0, Math.min(rect.height, e.clientY - rect.top));
  lens.classList.remove("hidden");
  lens.style.left = `${x - 56}px`;
  lens.style.top = `${y - 56}px`;
  lens.style.backgroundImage = `url('${img.src}')`;
  lens.style.backgroundSize = `${rect.width * 2.3}px ${rect.height * 2.3}px`;
  lens.style.backgroundPosition = `-${x * 2.3 - 56}px -${y * 2.3 - 56}px`;
};

// ---------- Main Feature Preview Router ----------
function getPreviewHTML(feature) {
  const id = feature.id;

  // 1. Luxury Homepage Hero (s1-1, s8-1)
  if (id === "s1-1" || id === "s8-1") {
    const heroes = [
      { tag: "AUTUMN / WINTER ARCHIVE", title: "The Jaipur Polki Suite", sub: "Hand-cut Syndicate Polki in 22K gold with Zambian emerald drops.", art: "choker", photo: true },
      { tag: "GIA SOLITAIRE VAULT", title: "Evara Platinum Capsule", sub: "D-Color VVS1 cushion & oval solitaires in whispered platinum.", art: "ring", photo: false },
      { tag: "HERITAGE TROUSSEAU", title: "Royal Jadau Kadas", sub: "140 hours of Jaipur meenakari & kundan craftsmanship.", art: "kada", photo: false }
    ];
    const h = heroes[MODAL_UI.heroIndex % heroes.length];
    return `
      <div class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="font-label-sm text-label-sm text-on-surface-variant">CAMPAIGN HERO SLOT</span>
          <div class="flex flex-wrap gap-2">
            ${heroes.map((x, idx) => `
              <button onclick="setPreviewProp('heroIndex', ${idx})" class="px-3 py-1.5 font-label-sm text-label-sm rounded transition-colors ${MODAL_UI.heroIndex === idx ? "bg-on-surface text-surface" : "border border-outline-variant text-on-surface-variant hover:border-primary"}">${x.title.split(" ")[1]}</button>
            `).join("")}
          </div>
        </div>
        <div class="relative rounded-xl overflow-hidden border border-outline-variant min-h-[300px] bg-on-surface text-surface flex items-center">
          <div class="absolute inset-0 opacity-75">
            ${h.photo ? getProductVisualHTML(CATALOG[0], { className: "w-full h-full object-cover" }) : getJewelryArtworkSVG(h.art, "22k", "w-full h-full object-cover")}
          </div>
          <div class="absolute inset-0 bg-gradient-to-r from-on-surface/90 via-on-surface/65 to-transparent"></div>
          <div class="relative z-10 p-7 md:p-11 max-w-xl">
            <span class="font-label-sm text-label-sm text-primary-fixed tracking-widest">${h.tag}</span>
            <h3 class="font-display-lg-mobile md:font-headline-lg text-display-lg-mobile md:text-headline-lg text-surface mt-2 mb-2">${h.title}</h3>
            <p class="font-body-sm text-body-sm text-surface/85 mb-5">${h.sub}</p>
            <div class="flex flex-wrap gap-3">
              <button onclick="openPreviewById('s1-4')" class="px-5 py-2.5 bg-primary-container text-on-primary-fixed font-label-md text-label-md rounded hover:bg-primary-fixed transition-colors">Explore Collection</button>
              <button onclick="openPreviewById('s4-2')" class="px-5 py-2.5 border border-surface/70 text-surface font-label-md text-label-md rounded hover:bg-surface/10 transition-colors">Book Private Viewing</button>
            </div>
          </div>
        </div>
      </div>`;
  }

  // 2. Featured Collections (s1-2, s8-3)
  if (id === "s1-2" || id === "s8-3") {
    const cols = [
      { title: "Bridal Polki", count: "28 Pieces", tag: "22K & Uncut", art: "choker", photo: true },
      { title: "Solitaire Vault", count: "19 Pieces", tag: "GIA Certified", art: "ring", photo: false },
      { title: "Heritage Jadau", count: "14 Pieces", tag: "Jaipur Atelier", art: "kada", photo: false },
      { title: "Contemporary 18K", count: "32 Pieces", tag: "Everyday Fine", art: "necklace", photo: false }
    ];
    return `
      <div class="space-y-6">
        <div class="flex items-center justify-between">
          <div>
            <span class="font-label-sm text-label-sm text-primary">CURATED CAPSULES</span>
            <h3 class="font-headline-md text-headline-md text-on-surface">Featured Collections</h3>
          </div>
          <button onclick="openPreviewById('s1-4')" class="font-label-md text-label-md text-primary border-b border-primary pb-0.5">Browse All Pieces →</button>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          ${cols.map(c => `
            <div onclick="setPreviewProp('filterGem','All'); openPreviewById('s1-4')" class="group cursor-pointer border border-outline-variant rounded-lg overflow-hidden bg-surface-container-low hover:border-primary-container transition-all">
              <div class="aspect-[4/4] overflow-hidden relative bg-surface-container">
                ${c.photo ? getProductVisualHTML(CATALOG[0], { className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" }) : getJewelryArtworkSVG(c.art, "22k", "w-full h-full group-hover:scale-105 transition-transform duration-500")}
                <span class="absolute top-3 left-3 px-2 py-0.5 bg-surface/95 text-on-surface font-label-sm text-label-sm rounded border border-outline-variant">${c.tag}</span>
              </div>
              <div class="p-4">
                <h4 class="font-headline-sm text-headline-sm text-on-surface">${c.title}</h4>
                <p class="font-body-sm text-body-sm text-on-surface-variant">${c.count}</p>
              </div>
            </div>
          `).join("")}
        </div>
      </div>`;
  }

  // 3. Live Product Search with Instant Suggestions (s1-3)
  if (id === "s1-3") {
    const q = MODAL_UI.searchQuery.trim().toLowerCase();
    const matches = CATALOG.filter(p =>
      !q || p.name.toLowerCase().includes(q) || p.gemstone.toLowerCase().includes(q) || p.metal.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q)
    );
    return `
      <div class="max-w-2xl mx-auto space-y-4">
        <div class="relative">
          <span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-primary">search</span>
          <input type="text" value="${MODAL_UI.searchQuery}" oninput="MODAL_UI.searchQuery=this.value; rerenderCurrentModal(); setTimeout(()=>{ const el=document.getElementById('modal-live-search'); if(el){el.focus(); el.setSelectionRange(el.value.length,el.value.length);} },0)" id="modal-live-search" placeholder="Try typing Polki, Solitaire, Emerald, 22K, or AUR-PK…" class="w-full pl-12 pr-24 py-3.5 bg-surface border-2 border-primary-container rounded-lg font-body-md text-body-md text-on-surface focus:outline-none">
          <span class="absolute right-4 top-1/2 -translate-y-1/2 font-label-sm text-label-sm text-outline">${matches.length} matches</span>
        </div>
        <div class="flex flex-wrap gap-2">
          ${["Polki", "Solitaire", "Emerald", "22K", "Platinum"].map(tag => `
            <button onclick="setPreviewProp('searchQuery','${tag}')" class="px-2.5 py-1 bg-surface-container-low border border-outline-variant rounded font-label-sm text-label-sm hover:border-primary">${tag}</button>
          `).join("")}
          ${q ? `<button onclick="setPreviewProp('searchQuery','')" class="px-2.5 py-1 text-primary font-label-sm text-label-sm underline">Clear</button>` : ""}
        </div>
        <div class="border border-outline-variant rounded-lg bg-surface divide-y divide-outline-variant overflow-hidden ambient-shadow">
          <div class="px-4 py-2 bg-surface-container-low font-label-sm text-label-sm text-on-surface-variant">LIVE CATALOG SUGGESTIONS</div>
          ${matches.length === 0 ? `<div class="p-6 text-center font-body-sm text-on-surface-variant">No pieces matched "${MODAL_UI.searchQuery}".</div>` : matches.map(p => `
            <div class="p-3 flex items-center gap-4 hover:bg-surface-container-low transition-colors">
              <div class="w-14 h-14 rounded overflow-hidden border border-outline-variant shrink-0 bg-surface-container">${getProductVisualHTML(p, { className: "w-full h-full object-cover" })}</div>
              <div class="flex-1 min-w-0">
                <p class="font-headline-sm text-[17px] text-on-surface truncate">${p.name}</p>
                <p class="font-body-sm text-[12px] text-on-surface-variant">${p.sku} · ${p.metal} · ${p.gemstone}</p>
              </div>
              <div class="text-right shrink-0">
                <p class="font-body-sm text-primary font-semibold">${formatPrice(calcPiecePrice(p))}</p>
                <button onclick="addToCart('${p.id}')" class="mt-1 px-2.5 py-1 bg-on-surface text-surface font-label-sm text-[10px] rounded hover:bg-primary-container hover:text-on-primary-fixed">+ Bag</button>
              </div>
            </div>
          `).join("")}
        </div>
      </div>`;
  }

  // 4. Multi-faceted Filters & Shop (s1-4, s8-2)
  if (id === "s1-4" || id === "s8-2") {
    const filtered = CATALOG.filter(p => {
      const price = calcPiecePrice(p);
      if (MODAL_UI.filterMetal !== "All" && !p.metal.includes(MODAL_UI.filterMetal)) return false;
      if (MODAL_UI.filterGem !== "All" && p.gemstone !== MODAL_UI.filterGem) return false;
      if (MODAL_UI.filterOccasion !== "All" && p.occasion !== MODAL_UI.filterOccasion) return false;
      if (price > MODAL_UI.filterMaxPrice) return false;
      return true;
    });
    return `
      <div class="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div class="md:col-span-4 border border-outline-variant rounded-lg p-4 space-y-4 bg-surface-container-low h-fit">
          <div class="flex justify-between items-center">
            <span class="font-label-md text-label-md">LIVE FILTERS</span>
            <button onclick="MODAL_UI.filterMetal='All';MODAL_UI.filterGem='All';MODAL_UI.filterOccasion='All';MODAL_UI.filterMaxPrice=600000;rerenderCurrentModal()" class="font-label-sm text-label-sm text-primary underline">Reset</button>
          </div>
          <div>
            <p class="font-label-sm text-label-sm text-on-surface-variant mb-2">METAL</p>
            <div class="flex flex-wrap gap-1.5">
              ${["All", "22K", "18K", "Platinum"].map(m => `
                <button onclick="setPreviewProp('filterMetal','${m}')" class="px-2.5 py-1 font-label-sm text-label-sm rounded ${MODAL_UI.filterMetal === m ? "bg-on-surface text-surface" : "border border-outline-variant bg-surface"}">${m}</button>
              `).join("")}
            </div>
          </div>
          <div>
            <p class="font-label-sm text-label-sm text-on-surface-variant mb-2">GEMSTONE</p>
            <div class="flex flex-wrap gap-1.5">
              ${["All", "Polki", "Solitaire", "Emerald"].map(g => `
                <button onclick="setPreviewProp('filterGem','${g}')" class="px-2.5 py-1 font-label-sm text-label-sm rounded ${MODAL_UI.filterGem === g ? "bg-on-surface text-surface" : "border border-outline-variant bg-surface"}">${g}</button>
              `).join("")}
            </div>
          </div>
          <div>
            <p class="font-label-sm text-label-sm text-on-surface-variant mb-2">OCCASION</p>
            <div class="flex flex-wrap gap-1.5">
              ${["All", "Bridal", "Engagement", "Festive", "Cocktail"].map(o => `
                <button onclick="setPreviewProp('filterOccasion','${o}')" class="px-2.5 py-1 font-label-sm text-label-sm rounded ${MODAL_UI.filterOccasion === o ? "bg-on-surface text-surface" : "border border-outline-variant bg-surface"}">${o}</button>
              `).join("")}
            </div>
          </div>
          <div>
            <div class="flex justify-between font-label-sm text-label-sm text-on-surface-variant mb-1">
              <span>MAX BUDGET</span><span>${formatPrice(MODAL_UI.filterMaxPrice)}</span>
            </div>
            <input type="range" min="180000" max="600000" step="20000" value="${MODAL_UI.filterMaxPrice}" oninput="setPreviewProp('filterMaxPrice', Number(this.value))" class="w-full accent-[#755a24]">
          </div>
        </div>

        <div class="md:col-span-8 space-y-4">
          <div class="flex items-center justify-between">
            <span class="font-body-sm text-body-sm text-on-surface-variant">Showing <strong>${filtered.length}</strong> of ${CATALOG.length} handcrafted pieces</span>
            <span class="font-label-sm text-label-sm text-primary">${CURRENCY_CONFIG[AURELIA_STATE.currency].label}</span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            ${filtered.map(p => {
              const wished = AURELIA_STATE.wishlist.includes(p.id);
              return `
                <div class="border border-outline-variant rounded-lg p-3.5 bg-surface flex flex-col justify-between hover:border-primary-container transition-colors">
                  <div>
                    <div class="relative aspect-[4/3] bg-surface-container-low rounded mb-3 overflow-hidden">
                      ${getProductVisualHTML(p, { className: "w-full h-full object-cover" })}
                      <button onclick="toggleWishlistItem('${p.id}')" class="absolute top-2 right-2 p-1.5 rounded-full bg-surface/90 border border-outline-variant text-primary">
                        <span class="material-symbols-outlined text-[18px] ${wished ? "material-symbols-filled" : ""}">favorite</span>
                      </button>
                    </div>
                    <span class="font-label-sm text-[10px] text-outline">${p.collection} · ${p.metal}</span>
                    <p class="font-headline-sm text-[18px] text-on-surface">${p.name}</p>
                  </div>
                  <div class="flex items-center justify-between mt-3 pt-2.5 border-t border-outline-variant/60">
                    <span class="font-body-sm font-semibold text-primary">${formatPrice(calcPiecePrice(p))}</span>
                    <button onclick="addToCart('${p.id}')" class="px-3 py-1.5 bg-on-surface text-surface font-label-sm text-[11px] rounded hover:bg-primary-container hover:text-on-primary-fixed">Add to Bag</button>
                  </div>
                </div>`;
            }).join("")}
          </div>
        </div>
      </div>`;
  }

  // 5. Mobile Responsive Preview (s1-5)
  if (id === "s1-5") {
    return `
      <div class="flex flex-col items-center space-y-4">
        <p class="font-body-sm text-body-sm text-on-surface-variant">Interactive 390px mobile storefront — tap tabs or add straight to your Jewel Bag</p>
        <div class="w-full max-w-[330px] border-[5px] border-on-surface rounded-[2.2rem] overflow-hidden bg-surface ambient-shadow">
          <div class="bg-on-surface text-surface text-center py-1.5 font-label-sm text-[10px] tracking-widest">9:41 · AURELIA MOBILE APP</div>
          <div class="px-4 py-3 flex justify-between items-center border-b border-outline-variant">
            <span class="material-symbols-outlined text-[20px]">menu</span>
            <span class="font-headline-sm tracking-[0.2em]">AURELIA</span>
            <span onclick="openPreviewById('s3-1')" class="material-symbols-outlined text-[20px] cursor-pointer">shopping_bag</span>
          </div>
          <div class="relative aspect-[4/3] bg-on-surface">
            ${getProductVisualHTML(CATALOG[0], { className: "w-full h-full object-cover opacity-80" })}
            <div class="absolute inset-0 bg-gradient-to-t from-on-surface/85 via-transparent to-transparent"></div>
            <div class="absolute bottom-3 left-3.5 text-surface">
              <span class="font-label-sm text-[9px] text-primary-fixed">NEW BRIDAL DROP</span>
              <p class="font-headline-sm text-[20px]">Jaipur Polki Suite</p>
              <button onclick="addToCart('p1')" class="mt-1.5 px-3 py-1 bg-primary-container text-on-primary-fixed font-label-sm text-[10px] rounded">Quick Add Choker</button>
            </div>
          </div>
          <div class="p-3.5 grid grid-cols-3 gap-2">
            ${["Bridal", "Solitaire", "Jadau"].map(t => `
              <button onclick="openPreviewById('s1-4')" class="border border-outline-variant rounded py-2 text-center font-label-sm text-[10px] hover:border-primary">${t}</button>
            `).join("")}
          </div>
        </div>
      </div>`;
  }

  // 6. SEO Metadata & Schema (s1-6, s7-4)
  if (id === "s1-6" || id === "s7-4") {
    return `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div class="lg:col-span-7 space-y-4">
          <div>
            <label class="block font-label-sm text-label-sm text-on-surface-variant mb-1">Meta Title (live preview)</label>
            <input type="text" id="seo-title-in" value="AURELIA | Handcrafted 22K Polki & Bridal Fine Jewelry" oninput="document.getElementById('seo-prev-title').textContent=this.value" class="w-full px-3 py-2 bg-surface border border-outline-variant rounded font-body-sm text-body-sm">
          </div>
          <div>
            <label class="block font-label-sm text-label-sm text-on-surface-variant mb-1">Canonical URL Slug</label>
            <input type="text" value="/collections/bridal-polki-heirlooms" oninput="document.getElementById('seo-prev-url').textContent='https://aureliafinejewelry.in' + this.value" class="w-full px-3 py-2 bg-surface border border-outline-variant rounded font-body-sm text-body-sm">
          </div>
          <div>
            <label class="block font-label-sm text-label-sm text-on-surface-variant mb-1">Meta Description</label>
            <textarea rows="3" oninput="document.getElementById('seo-prev-desc').textContent=this.value" class="w-full px-3 py-2 bg-surface border border-outline-variant rounded font-body-sm text-body-sm">Discover Aurelia's museum-grade 22K gold and uncut polki bridal jewelry. BIS 916 hallmarked, IGI certified, and handcrafted in Jaipur.</textarea>
          </div>
          <button onclick="showToast('SEO & Product Schema.org JSON-LD published')" class="px-6 py-2.5 bg-on-surface text-surface font-label-md text-label-md rounded hover:bg-primary-container hover:text-on-primary-fixed transition-colors">Save SEO &amp; Schema</button>
        </div>
        <div class="lg:col-span-5 space-y-4">
          <div class="border border-outline-variant rounded-lg p-5 bg-surface-container-low">
            <div class="flex items-center justify-between mb-3">
              <span class="font-label-sm text-label-sm text-on-surface-variant">LIVE GOOGLE SERP PREVIEW</span>
              <span class="px-2 py-0.5 bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm rounded">SEO: 98/100</span>
            </div>
            <div class="p-4 bg-surface border border-outline-variant rounded space-y-1">
              <p id="seo-prev-url" class="font-body-sm text-[12px] text-tertiary truncate">https://aureliafinejewelry.in/collections/bridal-polki-heirlooms</p>
              <h4 id="seo-prev-title" class="font-headline-sm text-[18px] text-primary">AURELIA | Handcrafted 22K Polki &amp; Bridal Fine Jewelry</h4>
              <p id="seo-prev-desc" class="font-body-sm text-[13px] text-on-surface-variant">Discover Aurelia's museum-grade 22K gold and uncut polki bridal jewelry. BIS 916 hallmarked, IGI certified, and handcrafted in Jaipur.</p>
            </div>
          </div>
        </div>
      </div>`;
  }

  // 7. Fast Loading & Image Optimization (s1-7)
  if (id === "s1-7") {
    return `
      <div class="space-y-5">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div class="border border-outline-variant rounded-lg p-5 bg-surface-container-low"><span class="font-label-sm text-label-sm text-primary">LCP SPEED</span><p class="font-headline-lg text-headline-lg text-on-surface mt-1">0.78s</p><p class="font-body-sm text-body-sm text-on-surface-variant">AVIF progressive blur-up</p></div>
          <div class="border border-outline-variant rounded-lg p-5 bg-surface-container-low"><span class="font-label-sm text-label-sm text-primary">PAYLOAD SAVED</span><p class="font-headline-lg text-headline-lg text-on-surface mt-1">81%</p><p class="font-body-sm text-body-sm text-on-surface-variant">4K macro compressed to 88 KB</p></div>
          <div class="border border-outline-variant rounded-lg p-5 bg-surface-container-low"><span class="font-label-sm text-label-sm text-primary">CORE WEB VITALS</span><p class="font-headline-lg text-headline-lg text-on-surface mt-1">99 / 100</p><p class="font-body-sm text-body-sm text-on-surface-variant">Mumbai, Delhi &amp; Dubai Edge</p></div>
        </div>
      </div>`;
  }

  // 8. Multi-language & Multi-currency (s1-8)
  if (id === "s1-8") {
    const langDict = {
      EN: { title: "Noor Polki & Emerald Choker", sub: "22K Hallmarked Gold · Insured Worldwide Delivery", btn: "Add to Jewel Bag" },
      HI: { title: "नूर पोल्की और पन्ना चोकर", sub: "22K हॉलमार्क सोना · बीमित डिलीवरी", btn: "बैग में जोड़ें" },
      AR: { title: "عقد نور بولكي والزمرد", sub: "ذهب عيار 22 · شحن مؤمن عالمياً", btn: "أضف إلى الحقيبة" }
    };
    const l = langDict[AURELIA_STATE.language] || langDict.EN;
    const p = CATALOG[0];
    return `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="border border-outline-variant rounded-lg p-5 space-y-4">
          <h4 class="font-headline-sm text-headline-sm text-on-surface">Global Currency &amp; Language</h4>
          <div class="grid grid-cols-2 gap-2">
            ${Object.keys(CURRENCY_CONFIG).map(c => `
              <button onclick="setGlobalCurrency('${c}')" class="p-3 border rounded font-label-md text-label-md transition-colors ${AURELIA_STATE.currency === c ? "border-primary bg-surface-container-low text-primary" : "border-outline-variant"}">${CURRENCY_CONFIG[c].label}</button>
            `).join("")}
          </div>
          <div class="flex gap-2 pt-2">
            ${[["EN", "English"], ["HI", "हिन्दी"], ["AR", "العربية"]].map(([code, label]) => `
              <button onclick="AURELIA_STATE.language='${code}'; rerenderCurrentModal()" class="flex-1 py-2 border rounded font-label-sm text-label-sm ${AURELIA_STATE.language === code ? "bg-on-surface text-surface border-on-surface" : "border-outline-variant"}">${label}</button>
            `).join("")}
          </div>
        </div>
        <div class="border border-outline-variant rounded-lg p-6 bg-surface-container-low flex flex-col justify-between">
          <div>
            <span class="font-label-sm text-label-sm text-primary">LIVE LOCALIZED PRODUCT CARD</span>
            <h4 class="font-headline-md text-headline-md text-on-surface mt-2">${l.title}</h4>
            <p class="font-headline-lg text-headline-lg text-primary mt-1">${formatPrice(calcPiecePrice(p))}</p>
            <p class="font-body-sm text-body-sm text-on-surface-variant mt-2">${l.sub}</p>
          </div>
          <button onclick="addToCart('p1')" class="mt-4 py-2.5 bg-on-surface text-surface font-label-md text-label-md rounded">${l.btn}</button>
        </div>
      </div>`;
  }

  // 9. Product Gallery with Hover Loupe Zoom, 360° Spin & Video Reel (s2-1, s8-4)
  if (id === "s2-1" || id === "s8-4") {
    const prod = getCatalogProduct(MODAL_UI.galleryProductId);
    const price = calcPiecePrice(prod, MODAL_UI.selectedTone);
    return `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div class="lg:col-span-7 space-y-3">
          <div class="relative aspect-[4/3] w-full rounded-lg border border-outline-variant overflow-hidden bg-surface-container-low">
            ${MODAL_UI.galleryMode === "photo" ? `
              <div class="relative w-full h-full cursor-crosshair" onmousemove="handleLoupeMove(event, this)" onmouseleave="this.querySelector('.loupe-lens')?.classList.add('hidden')">
                ${getProductVisualHTML(prod, { className: "w-full h-full object-cover", metalTone: MODAL_UI.selectedTone })}
                <div class="loupe-lens hidden pointer-events-none absolute w-28 h-28 rounded-full border-2 border-primary-container ambient-shadow bg-no-repeat z-20"></div>
                <span class="absolute top-3 right-3 px-2.5 py-1 bg-surface/90 border border-outline-variant rounded font-label-sm text-[10px] text-on-surface">Hover image for 2.3x Loupe Zoom</span>
              </div>
            ` : MODAL_UI.galleryMode === "spin" ? `
              <div class="w-full h-full flex flex-col items-center justify-center p-6 bg-surface-container-low">
                <div style="transform: perspective(700px) rotateY(${MODAL_UI.spinAngle}deg);" class="w-56 h-56 transition-transform duration-150">
                  ${getJewelryArtworkSVG(prod.artKind, MODAL_UI.selectedTone, "w-full h-full")}
                </div>
                <div class="w-full max-w-xs mt-2 flex items-center gap-3">
                  <span class="font-label-sm text-[10px] text-outline">0°</span>
                  <input type="range" min="-180" max="180" value="${MODAL_UI.spinAngle}" oninput="MODAL_UI.spinAngle=Number(this.value); rerenderCurrentModal()" class="flex-1 accent-[#755a24]">
                  <span class="font-label-sm text-[10px] text-primary">${MODAL_UI.spinAngle}°</span>
                </div>
              </div>
            ` : `
              <div class="w-full h-full bg-on-surface text-surface flex flex-col justify-between p-6">
                <div class="flex justify-between items-center"><span class="font-label-sm text-primary-fixed">JAIPUR ATELIER FILM · 01:42</span><span class="px-2 py-0.5 border border-primary-fixed/40 rounded text-[10px]">4K MACRO</span></div>
                <div class="text-center my-auto space-y-2">
                  <span class="material-symbols-outlined text-[52px] text-primary-fixed sparkle-pulse">play_circle</span>
                  <p class="font-headline-sm">Hand-Setting ${prod.name}</p>
                  <p class="font-body-sm text-surface/75">Chapter 2 of 3 · Kundan Gold Foil Fusion</p>
                </div>
                <div class="w-full bg-surface/20 h-1.5 rounded overflow-hidden"><div class="bg-primary-fixed h-full w-2/3"></div></div>
              </div>
            `}
            <div class="absolute bottom-3 left-3 flex gap-2 z-20">
              ${[["photo", "zoom_in", "Loupe"], ["spin", "360", "360° Spin"], ["video", "play_circle", "Atelier Film"]].map(([m, ic, lb]) => `
                <button onclick="setPreviewProp('galleryMode','${m}')" class="px-3 py-1.5 backdrop-blur border rounded font-label-sm text-label-sm inline-flex items-center gap-1.5 ${MODAL_UI.galleryMode === m ? "bg-on-surface text-surface border-on-surface" : "bg-surface/90 border-outline-variant text-on-surface"}">
                  <span class="material-symbols-outlined text-[16px]">${ic}</span> ${lb}
                </button>
              `).join("")}
            </div>
          </div>
          <div class="grid grid-cols-3 gap-2">
            ${CATALOG.slice(0, 3).map(p => `
              <button onclick="MODAL_UI.galleryProductId='${p.id}'; MODAL_UI.selectedTone='${p.defaultTone}'; rerenderCurrentModal()" class="p-2 border rounded text-left transition-colors ${MODAL_UI.galleryProductId === p.id ? "border-primary bg-surface-container-low" : "border-outline-variant"}">
                <p class="font-label-sm text-[11px] truncate">${p.name}</p>
                <p class="font-body-sm text-[11px] text-primary">${formatPrice(calcPiecePrice(p))}</p>
              </button>
            `).join("")}
          </div>
        </div>
        <div class="lg:col-span-5 flex flex-col justify-between space-y-4">
          <div>
            <span class="px-2.5 py-0.5 bg-surface-container border border-outline-variant rounded font-label-sm text-label-sm text-primary">${prod.purity}</span>
            <h3 class="font-headline-md text-headline-md text-on-surface mt-2 mb-1">${prod.name}</h3>
            <p class="font-headline-sm text-headline-sm text-primary mb-3">${formatPrice(price)}</p>
            <p class="font-body-sm text-body-sm text-on-surface-variant mb-4">${prod.desc}</p>
            <div class="border-t border-outline-variant pt-3 space-y-2 font-body-sm text-body-sm">
              <div class="flex justify-between"><span class="text-on-surface-variant">Gross Weight</span><span>${prod.grossWeight.toFixed(2)} g</span></div>
              <div class="flex justify-between"><span class="text-on-surface-variant">Net Gold Weight</span><span>${prod.netGoldWeight.toFixed(2)} g</span></div>
              <div class="flex justify-between"><span class="text-on-surface-variant">Dispatch</span><span class="text-tertiary">Insured Armored Transit</span></div>
            </div>
          </div>
          <div class="flex gap-2">
            <button onclick="addToCart('${prod.id}', '${MODAL_UI.selectedTone}')" class="flex-1 py-3 bg-on-surface text-surface font-label-md text-label-md rounded hover:bg-primary-container hover:text-on-primary-fixed transition-colors">Add to Jewel Bag</button>
            <button onclick="toggleWishlistItem('${prod.id}')" class="px-4 py-3 border border-outline-variant rounded hover:border-primary text-primary">
              <span class="material-symbols-outlined ${AURELIA_STATE.wishlist.includes(prod.id) ? "material-symbols-filled" : ""}">favorite</span>
            </button>
          </div>
        </div>
      </div>`;
  }

  // 10. Product Details: Purity, Weight & Price Transparency (s2-2)
  if (id === "s2-2") {
    const prod = getCatalogProduct(MODAL_UI.galleryProductId);
    const b = calcPieceBreakdown(prod);
    return `
      <div class="space-y-4">
        <div class="flex flex-wrap gap-2">
          ${CATALOG.slice(0, 4).map(p => `
            <button onclick="setPreviewProp('galleryProductId','${p.id}')" class="px-3 py-1.5 border rounded font-label-sm text-label-sm ${prod.id === p.id ? "bg-on-surface text-surface border-on-surface" : "border-outline-variant"}">${p.name}</button>
          `).join("")}
        </div>
        <div class="border border-outline-variant rounded-lg overflow-hidden">
          <div class="px-5 py-3 bg-surface-container-low border-b border-outline-variant flex justify-between items-center">
            <span class="font-label-md text-label-md">LIVE GOLD &amp; MAKING BREAKDOWN</span>
            <span class="font-label-sm text-primary">${prod.purity}</span>
          </div>
          <div class="divide-y divide-outline-variant font-body-sm text-body-sm">
            <div class="px-5 py-3 flex justify-between"><span class="text-on-surface-variant">Metal Rate (${prod.metal})</span><span>${formatPrice(b.ratePerGram)} / gram</span></div>
            <div class="px-5 py-3 flex justify-between"><span class="text-on-surface-variant">Net Gold Weight (${prod.netGoldWeight}g)</span><span>${formatPrice(b.metalCost)}</span></div>
            <div class="px-5 py-3 flex justify-between"><span class="text-on-surface-variant">Gemstones (${prod.stoneCarat} ct ${prod.gemstone})</span><span>${formatPrice(b.stoneCost)}</span></div>
            <div class="px-5 py-3 flex justify-between"><span class="text-on-surface-variant">Jaipur Karigar Making Charges</span><span>${formatPrice(b.makingCost)}</span></div>
            <div class="px-5 py-3 flex justify-between"><span class="text-on-surface-variant">Jewelry GST (3%)</span><span>${formatPrice(b.gst)}</span></div>
            <div class="px-5 py-3.5 flex justify-between bg-surface-container-low font-headline-sm text-on-surface"><span>Transparent Total</span><span class="text-primary">${formatPrice(b.totalWithGst)}</span></div>
          </div>
        </div>
      </div>`;
  }

  // 11. Certification Showcase & HUID Lookup (s2-3, s5-5)
  if (id === "s2-3" || id === "s5-5") {
    return `
      <div class="space-y-6">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div class="border border-outline-variant rounded-lg p-5 bg-surface-container-low"><span class="material-symbols-outlined text-primary text-[28px] mb-2">verified</span><h4 class="font-headline-sm text-headline-sm">BIS 916 HUID</h4><p class="font-body-sm text-body-sm text-on-surface-variant mt-1">6-digit alphanumeric laser-etched purity traceability.</p></div>
          <div class="border border-outline-variant rounded-lg p-5 bg-surface-container-low"><span class="material-symbols-outlined text-primary text-[28px] mb-2">diamond</span><h4 class="font-headline-sm text-headline-sm">IGI &amp; GIA Dossiers</h4><p class="font-body-sm text-body-sm text-on-surface-variant mt-1">Independent diamond grading &amp; girdle laser inscription.</p></div>
          <div class="border border-outline-variant rounded-lg p-5 bg-surface-container-low"><span class="material-symbols-outlined text-primary text-[28px] mb-2">auto_awesome</span><h4 class="font-headline-sm text-headline-sm">Lifetime Buyback</h4><p class="font-body-sm text-body-sm text-on-surface-variant mt-1">100% prevailing gold rate exchange guarantee.</p></div>
        </div>
        <div class="border border-primary-container/50 rounded-lg p-4 bg-surface flex flex-col sm:flex-row items-center gap-3">
          <input id="huid-in" type="text" value="A9F82K" class="flex-1 px-3 py-2 border border-outline-variant rounded font-label-md uppercase">
          <button onclick="document.getElementById('huid-res').classList.remove('hidden'); showToast('HUID verified via BIS Registry')" class="px-5 py-2 bg-on-surface text-surface font-label-sm rounded">Verify HUID / GIA</button>
        </div>
        <div id="huid-res" class="p-4 border border-tertiary/40 bg-tertiary-fixed/25 rounded-lg font-body-sm text-on-tertiary-fixed">
          ✓ Verified Authentic · <strong>A9F82K</strong> · 22K (916) Gold · Noor Polki Choker · Assayed Jaipur Center
        </div>
      </div>`;
  }

  // 12. Metal Options with Live SVG Alloy Retinting (s2-4)
  if (id === "s2-4") {
    const tone = METAL_TONES[MODAL_UI.selectedTone] || METAL_TONES["22k"];
    const prod = CATALOG[1]; // Solitaire Ring looks great across all 5 alloys
    return `
      <div class="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div class="md:col-span-5 aspect-square rounded-xl border border-outline-variant overflow-hidden bg-surface-container-low">
          ${getJewelryArtworkSVG("ring", MODAL_UI.selectedTone, "w-full h-full")}
        </div>
        <div class="md:col-span-7 space-y-4">
          <span class="font-label-sm text-label-sm text-primary">INTERACTIVE ALLOY STUDIO</span>
          <h4 class="font-headline-md text-headline-md text-on-surface">${prod.name} in ${tone.label}</h4>
          <p class="font-headline-sm text-primary">${formatPrice(calcPiecePrice(prod, MODAL_UI.selectedTone))} <span class="text-body-sm text-outline font-normal">· ${tone.purity}</span></p>
          <div class="grid grid-cols-2 sm:grid-cols-5 gap-2.5 pt-2">
            ${Object.entries(METAL_TONES).map(([key, m]) => `
              <button onclick="setPreviewProp('selectedTone','${key}')" class="p-3 border rounded-lg text-center transition-all ${MODAL_UI.selectedTone === key ? "border-2 border-primary bg-surface-container-low" : "border-outline-variant"}">
                <span class="block w-6 h-6 rounded-full mx-auto mb-1.5 border border-outline-variant" style="background:${m.swatch}"></span>
                <span class="font-label-sm text-[10px]">${m.label.replace("Gold", "").trim()}</span>
              </button>
            `).join("")}
          </div>
          <button onclick="addToCart('p2', '${MODAL_UI.selectedTone}')" class="px-6 py-2.5 bg-on-surface text-surface font-label-md text-label-md rounded">Add ${tone.label} Ring to Bag</button>
        </div>
      </div>`;
  }

  // 13. Ring-Size Guide & Calibrator Slider (s2-5)
  if (id === "s2-5") {
    const mm = MODAL_UI.ringDiameterMm;
    const indSize = Math.round((mm - 12.7) / 0.32);
    const usSize = ((mm - 11.6) / 0.81).toFixed(1);
    const px = Math.round(mm * 5.2);
    return `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div class="border border-outline-variant rounded-xl p-6 bg-surface-container-low flex flex-col items-center space-y-4">
          <div class="h-36 flex items-center justify-center">
            <div style="width:${px}px;height:${px}px;" class="rounded-full border-[6px] border-primary-container bg-surface flex items-center justify-center ambient-shadow transition-all">
              <span class="font-label-sm text-[11px] text-primary">${mm.toFixed(1)} mm</span>
            </div>
          </div>
          <div class="w-full space-y-1">
            <label class="flex justify-between font-label-sm text-label-sm"><span>Slide Inner Diameter</span><span>${mm.toFixed(1)} mm</span></label>
            <input type="range" min="14.5" max="20.5" step="0.2" value="${mm}" oninput="setPreviewProp('ringDiameterMm', Number(this.value))" class="w-full accent-[#755a24]">
          </div>
        </div>
        <div class="space-y-4">
          <h4 class="font-headline-md text-headline-md">Calibrated Fit Conversion</h4>
          <div class="grid grid-cols-3 gap-3 text-center">
            <div class="p-3 border border-primary-container bg-surface-container-low rounded-lg"><span class="font-label-sm text-[10px] text-primary">INDIAN</span><p class="font-headline-md">${indSize}</p></div>
            <div class="p-3 border border-outline-variant rounded-lg"><span class="font-label-sm text-[10px] text-outline">US / CA</span><p class="font-headline-md">${usSize}</p></div>
            <div class="p-3 border border-outline-variant rounded-lg"><span class="font-label-sm text-[10px] text-outline">CIRCUMFERENCE</span><p class="font-headline-md">${(mm * 3.1416).toFixed(1)}mm</p></div>
          </div>
          <button onclick="showToast('Complimentary ring sizer kit requested for size ${indSize}')" class="w-full py-2.5 bg-on-surface text-surface font-label-md rounded">Order Free Physical Ring Sizer</button>
        </div>
      </div>`;
  }

  // 14. Stateful Wishlist (s2-6, s8-19)
  if (id === "s2-6" || id === "s8-19") {
    const items = AURELIA_STATE.wishlist.map(getCatalogProduct);
    return `
      <div class="space-y-4">
        <div class="flex flex-wrap justify-between items-center gap-2">
          <div>
            <span class="font-label-sm text-primary">PRIVATE CURATION BOARD</span>
            <h4 class="font-headline-md text-headline-md">Ananya's Bridal Trousseau (${items.length})</h4>
          </div>
          <button onclick="navigator.clipboard?.writeText(location.href); showToast('Shareable bridal wishlist link copied')" class="px-4 py-2 border border-outline-variant rounded font-label-sm hover:border-primary">Share Board Link</button>
        </div>
        ${items.length === 0 ? `<div class="p-8 text-center border border-outline-variant rounded-lg bg-surface-container-low">Your wishlist is empty. <button onclick="openPreviewById('s1-4')" class="text-primary underline ml-1">Explore pieces</button></div>` : `
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            ${items.map(p => `
              <div class="border border-outline-variant rounded-lg p-3.5 flex gap-4 items-center bg-surface">
                <div class="w-20 h-20 rounded overflow-hidden shrink-0 border border-outline-variant">${getProductVisualHTML(p, { className: "w-full h-full object-cover" })}</div>
                <div class="flex-1 min-w-0">
                  <p class="font-headline-sm text-[17px] truncate">${p.name}</p>
                  <p class="font-body-sm text-primary font-semibold">${formatPrice(calcPiecePrice(p))}</p>
                  <div class="flex gap-3 mt-2">
                    <button onclick="addToCart('${p.id}')" class="font-label-sm text-[11px] text-on-surface underline">Move to Bag</button>
                    <button onclick="toggleWishlistItem('${p.id}')" class="font-label-sm text-[11px] text-outline hover:text-error">Remove</button>
                  </div>
                </div>
              </div>
            `).join("")}
          </div>`}
      </div>`;
  }

  // 15. Verified Customer Reviews (s2-7)
  if (id === "s2-7") {
    return `
      <div class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-4 p-4 border border-outline-variant rounded-lg bg-surface-container-low">
          <div class="flex items-center gap-4">
            <span class="font-headline-lg text-primary">4.9</span>
            <div><p class="font-label-md">★★★★★ · 142 VERIFIED PATRONS</p><p class="font-body-sm text-on-surface-variant">100% recommend Aurelia craftsmanship</p></div>
          </div>
          <button onclick="document.getElementById('new-rev-box').classList.toggle('hidden')" class="px-4 py-2 bg-on-surface text-surface font-label-sm rounded">Write Review</button>
        </div>
        <div id="new-rev-box" class="hidden p-4 border border-primary-container rounded-lg bg-surface space-y-3">
          <input id="rev-author" type="text" placeholder="Your Name & City (e.g. Tara S. · Udaipur)" class="w-full px-3 py-2 border border-outline-variant rounded font-body-sm">
          <textarea id="rev-body" rows="2" placeholder="Share your experience with craftsmanship & delivery…" class="w-full px-3 py-2 border border-outline-variant rounded font-body-sm"></textarea>
          <button onclick="AURELIA_STATE.reviews.unshift({id:'REV-'+(AURELIA_STATE.reviews.length+1), patron:document.getElementById('rev-author').value||'Guest Patron', city:'India', item:'Noor Polki Choker', rating:5, text:document.getElementById('rev-body').value||'Exquisite finish.', status:'Published'}); showToast('Thank you! Review submitted.'); rerenderCurrentModal()" class="px-4 py-2 bg-primary-container text-on-primary-fixed font-label-sm rounded">Publish Review</button>
        </div>
        <div class="space-y-3">
          ${AURELIA_STATE.reviews.map(r => `
            <div class="border border-outline-variant rounded-lg p-4 bg-surface">
              <div class="flex justify-between mb-1"><span class="font-headline-sm text-[17px]">${r.patron} · ${r.city}</span><span class="font-label-sm text-tertiary">✓ Verified · ${r.item}</span></div>
              <p class="font-body-sm text-on-surface-variant">"${r.text}"</p>
            </div>
          `).join("")}
        </div>
      </div>`;
  }

  // 16. Gift Packaging & Calligraphy Note (s2-8, s5-11)
  if (id === "s2-8" || id === "s5-11") {
    const activeNote = AURELIA_STATE.cart[0]?.giftNote || "Dearest Tara, may this heirloom shine through every milestone. With love, Maa.";
    return `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div class="border border-outline-variant rounded-xl overflow-hidden bg-surface-container-low">
          ${getJewelryArtworkSVG("box", "22k", "w-full h-56")}
          <div class="p-4 border-t border-outline-variant">
            <h4 class="font-headline-sm">Handcrafted Teak &amp; Champagne Suede Case</h4>
            <p class="font-body-sm text-on-surface-variant mt-1">Finished with antique brass clasp, wax crest seal, and anti-tarnish silk wrap.</p>
          </div>
        </div>
        <div class="space-y-3">
          <label class="block font-label-sm text-on-surface-variant">HANDWRITTEN CALLIGRAPHY CARD</label>
          <textarea id="gift-note-in" rows="4" class="w-full px-3 py-2 bg-surface border border-outline-variant rounded font-body-sm italic">${activeNote}</textarea>
          <button onclick="if(AURELIA_STATE.cart[0]){AURELIA_STATE.cart[0].giftNote=document.getElementById('gift-note-in').value;} showToast('Calligraphy gift note saved to your Jewel Bag')" class="w-full py-2.5 bg-on-surface text-surface font-label-md rounded">Attach Calligraphy Note to Bag</button>
        </div>
      </div>`;
  }

  // 17. Stateful Bag & Cart (s3-1, s8-16)
  if (id === "s3-1" || id === "s8-16") {
    const totals = getCartTotals();
    return `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div class="lg:col-span-7 space-y-3">
          ${AURELIA_STATE.cart.length === 0 ? `<div class="p-8 text-center border border-outline-variant rounded-lg bg-surface-container-low">Your Jewel Bag is empty. <button onclick="addToCart('p1')" class="text-primary underline ml-1">Restore Noor Choker</button></div>` : AURELIA_STATE.cart.map((line, idx) => {
            const p = getCatalogProduct(line.productId);
            const unit = calcPiecePrice(p, line.metalTone);
            return `
              <div class="border border-outline-variant rounded-lg p-4 flex gap-4 items-center bg-surface">
                <div class="w-20 h-20 rounded overflow-hidden shrink-0 border border-outline-variant">${getProductVisualHTML(p, { className: "w-full h-full object-cover", metalTone: line.metalTone })}</div>
                <div class="flex-1 min-w-0">
                  <h4 class="font-headline-sm text-[18px] truncate">${p.name}</h4>
                  <p class="font-body-sm text-[12px] text-on-surface-variant">${METAL_TONES[line.metalTone].label} · ${line.size}</p>
                  <p class="font-body-sm text-primary font-semibold mt-1">${formatPrice(unit * line.qty)}</p>
                </div>
                <div class="flex items-center border border-outline-variant rounded">
                  <button onclick="updateCartQty(${idx}, -1)" class="px-2.5 py-1 hover:bg-surface-container">-</button>
                  <span class="px-2.5 font-label-sm">${line.qty}</span>
                  <button onclick="updateCartQty(${idx}, 1)" class="px-2.5 py-1 hover:bg-surface-container">+</button>
                </div>
              </div>`;
          }).join("")}
          <div class="pt-2 flex flex-wrap items-center gap-2">
            <span class="font-label-sm text-[11px] text-outline">QUICK ADD:</span>
            ${CATALOG.slice(1, 4).map(p => `<button onclick="addToCart('${p.id}')" class="px-2.5 py-1 border border-outline-variant rounded font-label-sm text-[11px] hover:border-primary">+ ${p.name.split(" ")[0]}</button>`).join("")}
          </div>
        </div>
        <div class="lg:col-span-5 border border-outline-variant rounded-lg p-5 bg-surface-container-low space-y-3 h-fit">
          <h4 class="font-headline-sm">Bag Summary</h4>
          <div class="flex justify-between font-body-sm"><span>Subtotal</span><span>${formatPrice(totals.subtotal)}</span></div>
          ${totals.discount > 0 ? `<div class="flex justify-between font-body-sm text-tertiary"><span>Privilege (${AURELIA_STATE.appliedCoupon})</span><span>-${formatPrice(totals.discount)}</span></div>` : ""}
          <div class="flex justify-between font-body-sm"><span>3% Jewelry GST</span><span>${formatPrice(totals.gst)}</span></div>
          <div class="flex justify-between font-body-sm"><span>Insured Armored Transit</span><span class="text-tertiary">Complimentary</span></div>
          <div class="flex justify-between font-headline-sm pt-2 border-t border-outline-variant"><span>Total</span><span class="text-primary">${formatPrice(totals.total)}</span></div>
          <div class="flex gap-2 pt-2">
            <input id="bag-coupon-in" type="text" placeholder="Promo (PRIVE2025)" value="${AURELIA_STATE.appliedCoupon || ""}" class="flex-1 px-2.5 py-1.5 border border-outline-variant rounded text-[12px] uppercase">
            <button onclick="applyCouponCode(document.getElementById('bag-coupon-in').value)" class="px-3 py-1.5 border border-on-surface rounded font-label-sm text-[11px]">Apply</button>
          </div>
          <button onclick="openPreviewById('s3-2')" class="w-full py-2.5 bg-on-surface text-surface font-label-md rounded hover:bg-primary-container hover:text-on-primary-fixed transition-colors">Proceed to Secure Checkout</button>
        </div>
      </div>`;
  }

  // 18. Secure Checkout & Payment Rails (s3-2, s3-4, s8-17)
  if (id === "s3-2" || id === "s3-4" || id === "s8-17") {
    const totals = getCartTotals();
    return `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div class="lg:col-span-7 space-y-4">
          <div class="border border-outline-variant rounded-lg p-4 bg-surface-container-low space-y-2">
            <h4 class="font-label-md">1. INSURED ARMORED DELIVERY ADDRESS</h4>
            <input id="chk-name" type="text" value="Rhea Kapoor" class="w-full px-3 py-2 bg-surface border border-outline-variant rounded font-body-sm">
            <input type="text" value="14 Altamount Road, Cumballa Hill, Mumbai 400026" class="w-full px-3 py-2 bg-surface border border-outline-variant rounded font-body-sm">
          </div>
          <div class="border border-outline-variant rounded-lg p-4 space-y-3">
            <h4 class="font-label-md">2. PAYMENT RAIL</h4>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <button onclick="showToast('UPI Intent selected')" class="py-2 px-3 border border-primary bg-surface-container-low font-label-sm text-primary rounded">UPI</button>
              <button onclick="showToast('3DS2 Card selected')" class="py-2 px-3 border border-outline-variant font-label-sm rounded">Card</button>
              <button onclick="openPreviewById('s3-5')" class="py-2 px-3 border border-outline-variant font-label-sm rounded">0% EMI</button>
              <button onclick="showToast('Insured COD up to ₹2L')" class="py-2 px-3 border border-outline-variant font-label-sm rounded">COD</button>
            </div>
            <input type="text" value="rhea.kapoor@okhdfcbank" class="w-full px-3 py-2 bg-surface border border-outline-variant rounded font-body-sm">
          </div>
        </div>
        <div class="lg:col-span-5 border border-outline-variant rounded-lg p-5 bg-surface-container-low flex flex-col justify-between">
          <div class="space-y-2.5">
            <h4 class="font-headline-sm">Checkout Total (${AURELIA_STATE.cart.reduce((a, b) => a + b.qty, 0)} items)</h4>
            <div class="flex justify-between font-body-sm pt-2 border-t border-outline-variant"><span>Jewel Subtotal</span><span>${formatPrice(totals.subtotal)}</span></div>
            <div class="flex justify-between font-body-sm"><span>3% GST</span><span>${formatPrice(totals.gst)}</span></div>
            <div class="flex justify-between font-headline-sm pt-3 border-t border-outline-variant"><span>Payable</span><span class="text-primary">${formatPrice(totals.total)}</span></div>
          </div>
          <button onclick="placeSecureOrder()" class="w-full mt-5 py-3 bg-on-surface text-surface font-label-md rounded hover:bg-primary-container hover:text-on-primary-fixed transition-colors">Place Secure Order</button>
        </div>
      </div>`;
  }

  // 19. Guest Checkout & OTP Login (s3-3, s8-18)
  if (id === "s3-3" || id === "s8-18") {
    return `
      <div class="max-w-md mx-auto border border-outline-variant rounded-xl p-6 bg-surface-container-low space-y-4">
        <span class="block text-center font-label-sm text-primary">AURELIA PATRON VAULT</span>
        <h4 class="font-headline-md text-center">OTP or Discreet Guest Access</h4>
        <input type="text" value="+91 98201 44510" class="w-full px-3 py-2.5 bg-surface border border-outline-variant rounded font-body-sm">
        <button onclick="document.getElementById('otp-box').classList.remove('hidden'); showToast('4-digit OTP 4829 sent via WhatsApp')" class="w-full py-2.5 bg-on-surface text-surface font-label-md rounded">Send WhatsApp / SMS OTP</button>
        <div id="otp-box" class="hidden space-y-2 pt-1">
          <input type="text" value="4829" class="w-full px-3 py-2 bg-surface border border-primary rounded text-center tracking-[0.5em] font-semibold">
          <button onclick="showToast('Authenticated as Ananya Singhania (Aurelia Privé)')" class="w-full py-2 bg-primary-container text-on-primary-fixed font-label-sm rounded">Verify &amp; Enter Vault</button>
        </div>
        <div class="text-center font-label-sm text-outline">OR</div>
        <button onclick="showToast('Discreet Guest Session active')" class="w-full py-2.5 border border-outline-variant bg-surface font-label-md rounded">Continue as Discreet Guest</button>
      </div>`;
  }

  // 20. Interactive EMI & Payment Plans (s3-5)
  if (id === "s3-5") {
    const baseTotal = getCartTotals().total || 485000;
    const down = Math.round((baseTotal * MODAL_UI.emiDownPct) / 100);
    const financed = baseTotal - down;
    const ratePct = MODAL_UI.emiMonths <= 6 ? 0 : 0.08;
    const monthly = Math.round((financed * (1 + ratePct)) / MODAL_UI.emiMonths);
    return `
      <div class="space-y-5">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 border border-outline-variant rounded-lg bg-surface-container-low">
          <div>
            <div class="flex justify-between font-label-sm mb-1"><span>Down Payment</span><span>${MODAL_UI.emiDownPct}% (${formatPrice(down)})</span></div>
            <input type="range" min="0" max="50" step="5" value="${MODAL_UI.emiDownPct}" oninput="setPreviewProp('emiDownPct', Number(this.value))" class="w-full accent-[#755a24]">
          </div>
          <div class="flex items-center justify-between md:justify-end gap-4">
            <div class="text-right">
              <span class="font-label-sm text-primary">${MODAL_UI.emiMonths <= 6 ? "0% NO-COST EMI" : "ATELIER FLEXI PLAN"}</span>
              <p class="font-headline-lg text-on-surface">${formatPrice(monthly)}<span class="text-body-sm text-outline">/mo</span></p>
            </div>
          </div>
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
          ${[3, 6, 9, 12].map(m => `
            <button onclick="setPreviewProp('emiMonths', ${m})" class="p-4 border rounded-lg text-left transition-all ${MODAL_UI.emiMonths === m ? "border-2 border-primary bg-surface-container-low" : "border-outline-variant"}">
              <span class="font-label-sm text-[10px] ${m <= 6 ? "text-tertiary" : "text-outline"}">${m <= 6 ? "0% INTEREST" : "LOW APR"}</span>
              <p class="font-headline-md mt-1">${m} Mo</p>
              <p class="font-body-sm text-[12px] text-on-surface-variant">HDFC / ICICI / Amex</p>
            </button>
          `).join("")}
        </div>
      </div>`;
  }

  // 21. Interactive Pincode Serviceability Checker (s3-6)
  if (id === "s3-6") {
    const pin = MODAL_UI.pincodeInput.trim();
    const map = {
      "400001": { city: "Mumbai Fort / Kala Ghoda", days: "Same-Day / 24 Hrs", carrier: "Aurelia White-Glove Vault Escort", cod: true },
      "110001": { city: "New Delhi Central", days: "1–2 Business Days", carrier: "Sequel Armored Logistics", cod: true },
      "302001": { city: "Jaipur Johari Bazaar", days: "Same-Day Atelier Dispatch", carrier: "Atelier Direct Courier", cod: true },
      "560001": { city: "Bengaluru MG Road", days: "2 Business Days", carrier: "Brinks India Insured", cod: true }
    };
    const info = map[pin] || (/^\d{6}$/.test(pin) ? { city: `Verified Pincode ${pin}`, days: "3–4 Business Days", carrier: "Sequel Armored Air Transit", cod: false } : null);
    return `
      <div class="max-w-lg mx-auto space-y-4">
        <div class="flex gap-2">
          <input id="pin-in" type="text" maxlength="6" value="${pin}" class="flex-1 px-3 py-2.5 bg-surface border border-outline-variant rounded font-body-sm">
          <button onclick="setPreviewProp('pincodeInput', document.getElementById('pin-in').value)" class="px-5 py-2.5 bg-on-surface text-surface font-label-md rounded">Check</button>
        </div>
        <div class="flex flex-wrap gap-2">
          ${[["400001", "Mumbai"], ["110001", "Delhi"], ["302001", "Jaipur"], ["560001", "Bengaluru"]].map(([code, lbl]) => `
            <button onclick="setPreviewProp('pincodeInput','${code}')" class="px-2.5 py-1 border border-outline-variant rounded font-label-sm text-[11px] hover:border-primary">${lbl} (${code})</button>
          `).join("")}
        </div>
        ${info ? `
          <div class="p-4 border border-tertiary/40 bg-tertiary-fixed/30 rounded-lg font-body-sm space-y-1">
            <p class="font-semibold text-on-tertiary-fixed">✓ 100% Insured Delivery Available · ${info.city}</p>
            <p class="text-on-tertiary-fixed-variant">Estimated Arrival: <strong>${info.days}</strong> via ${info.carrier}</p>
            <p class="text-on-tertiary-fixed-variant text-[12px]">Boutique Pickup &amp; Try-Before-Accept: ${info.cod ? "Available" : "Prepaid Insured Only"}</p>
          </div>
        ` : `<div class="p-4 border border-error/40 bg-error-container/30 rounded-lg font-body-sm text-error">Enter a valid 6-digit Indian pincode.</div>`}
      </div>`;
  }

  // 22. Order Tracking (s3-7, s8-20)
  if (id === "s3-7" || id === "s8-20") {
    const ord = AURELIA_STATE.orders[0];
    return `
      <div class="space-y-5">
        <div class="flex flex-wrap justify-between items-center border-b border-outline-variant pb-3 gap-2">
          <div><span class="font-label-sm text-primary">ORDER ${ord.id} · ${ord.patron}</span><h4 class="font-headline-sm">${ord.item}</h4></div>
          <span class="px-3 py-1 bg-tertiary-fixed text-on-tertiary-fixed rounded font-label-sm">${ord.status}</span>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-4 gap-3 font-body-sm">
          <div class="p-3.5 border border-primary-container rounded bg-surface-container-low">✓ Order Confirmed<br><span class="text-outline text-[12px]">Vault Reserved</span></div>
          <div class="p-3.5 border border-primary-container rounded bg-surface-container-low">✓ BIS 916 HUID<br><span class="text-outline text-[12px]">Purity Assayed</span></div>
          <div class="p-3.5 border border-primary-container rounded bg-surface-container-low">● Armored Transit<br><span class="text-primary text-[12px]">Sealed Sequel Van</span></div>
          <div class="p-3.5 border border-outline-variant rounded opacity-65">○ Hand Delivery<br><span class="text-outline text-[12px]">OTP Signature</span></div>
        </div>
      </div>`;
  }

  // 23. Shipping, Returns & Lifetime Buyback (s3-8, s8-13)
  if (id === "s3-8" || id === "s8-13") {
    return `
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 font-body-sm">
        <div class="border border-outline-variant rounded-lg p-5 bg-surface-container-low"><h4 class="font-headline-sm mb-1">100% Insured Transit</h4><p class="text-on-surface-variant">Every shipment carries Lloyds/Sequel transit insurance until signed biometric hand-delivery.</p></div>
        <div class="border border-outline-variant rounded-lg p-5 bg-surface-container-low"><h4 class="font-headline-sm mb-1">15-Day Exchange</h4><p class="text-on-surface-variant">Complimentary armored reverse pickup for unworn non-bespoke pieces within 15 days.</p></div>
        <div class="border border-outline-variant rounded-lg p-5 bg-surface-container-low"><h4 class="font-headline-sm mb-1">Lifetime Buyback</h4><p class="text-on-surface-variant">100% prevailing 22K gold value &amp; 90% diamond value guaranteed across all Aurelia salons.</p></div>
      </div>`;
  }

  // 24. Coupon & Discount System (s3-9)
  if (id === "s3-9") {
    const totals = getCartTotals();
    return `
      <div class="max-w-lg mx-auto space-y-4">
        <div class="flex gap-2">
          <input id="coup-in" type="text" value="${AURELIA_STATE.appliedCoupon || "PRIVE2025"}" class="flex-1 px-3 py-2.5 bg-surface border border-outline-variant rounded font-label-md uppercase">
          <button onclick="applyCouponCode(document.getElementById('coup-in').value)" class="px-5 py-2.5 bg-on-surface text-surface font-label-md rounded">Apply</button>
        </div>
        <div class="space-y-2">
          ${AURELIA_STATE.coupons.filter(c => c.active).map(c => `
            <div onclick="applyCouponCode('${c.code}')" class="cursor-pointer p-3.5 border rounded-lg flex justify-between items-center font-body-sm ${AURELIA_STATE.appliedCoupon === c.code ? "border-primary bg-surface-container-low" : "border-outline-variant"}">
              <span><strong>${c.code}</strong> · ${c.label}</span>
              <span class="text-tertiary font-semibold">${c.type === "flat" ? "-" + formatPrice(c.value) : "-" + c.value + "%"}</span>
            </div>
          `).join("")}
        </div>
        <p class="text-center font-body-sm text-on-surface-variant">Active Bag Savings: <strong class="text-primary">${formatPrice(totals.discount)}</strong></p>
      </div>`;
  }

  // 25. Gift Cards (s3-10)
  if (id === "s3-10") {
    const isObsidian = MODAL_UI.giftTheme === "obsidian";
    return `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div class="lg:col-span-6">
          <div class="w-full max-w-md mx-auto aspect-[1.6/1] rounded-xl p-6 flex flex-col justify-between border ambient-shadow transition-colors ${isObsidian ? "bg-on-surface text-surface border-primary-container" : "bg-surface-container-low text-on-surface border-primary"}">
            <div class="flex justify-between items-start">
              <span class="font-headline-md tracking-widest">AURELIA</span>
              <span class="font-label-sm ${isObsidian ? "text-primary-fixed-dim" : "text-primary"}">PRIVILEGE GIFT CARD</span>
            </div>
            <div>
              <p class="font-headline-lg ${isObsidian ? "text-primary-fixed" : "text-primary"}">${formatPrice(MODAL_UI.giftAmount)}</p>
              <p class="font-body-sm opacity-80 mt-1">Valid across boutiques &amp; online archive</p>
            </div>
          </div>
        </div>
        <div class="lg:col-span-6 space-y-4">
          <div class="flex flex-wrap gap-2">
            ${[25000, 50000, 100000, 250000].map(amt => `
              <button onclick="setPreviewProp('giftAmount', ${amt})" class="px-3 py-1.5 border rounded font-label-sm ${MODAL_UI.giftAmount === amt ? "border-primary bg-surface-container-low text-primary" : "border-outline-variant"}">${formatPrice(amt)}</button>
            `).join("")}
          </div>
          <div class="flex gap-2">
            <button onclick="setPreviewProp('giftTheme','obsidian')" class="flex-1 py-1.5 border rounded font-label-sm ${isObsidian ? "bg-on-surface text-surface" : "border-outline-variant"}">Obsidian Gold</button>
            <button onclick="setPreviewProp('giftTheme','ivory')" class="flex-1 py-1.5 border rounded font-label-sm ${!isObsidian ? "bg-on-surface text-surface" : "border-outline-variant"}">Champagne Ivory</button>
          </div>
          <input type="text" value="Kavya Malhotra" class="w-full px-3 py-2 bg-surface border border-outline-variant rounded font-body-sm">
          <button onclick="showToast('Aurelia ${formatPrice(MODAL_UI.giftAmount)} Gift Card scheduled')" class="w-full py-2.5 bg-on-surface text-surface font-label-md rounded">Send Privilege Gift Card</button>
        </div>
      </div>`;
  }

  // 26. Custom Jewelry Request (s4-1, s8-8)
  if (id === "s4-1" || id === "s8-8") {
    return `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div class="lg:col-span-7 space-y-4">
          <p class="font-body-sm text-on-surface-variant">Configure a bespoke Jaipur atelier brief. Our master karigars begin with a hand-painted gouache plate.</p>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block font-label-sm text-on-surface-variant mb-1">Silhouette</label>
              <select onchange="setPreviewProp('bespokeType', this.value)" class="w-full px-3 py-2 bg-surface border border-outline-variant rounded font-body-sm">
                ${[["choker", "Bridal Choker"], ["ring", "Solitaire Ring"], ["jhumkas", "Polki Jhumkas"], ["kada", "Royal Kada"]].map(([v, l]) => `<option value="${v}" ${MODAL_UI.bespokeType === v ? "selected" : ""}>${l}</option>`).join("")}
              </select>
            </div>
            <div>
              <label class="block font-label-sm text-on-surface-variant mb-1">Metal Alloy</label>
              <select onchange="setPreviewProp('bespokeTone', this.value)" class="w-full px-3 py-2 bg-surface border border-outline-variant rounded font-body-sm">
                ${Object.entries(METAL_TONES).map(([k, m]) => `<option value="${k}" ${MODAL_UI.bespokeTone === k ? "selected" : ""}>${m.label}</option>`).join("")}
              </select>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block font-label-sm text-on-surface-variant mb-1">Gemstone Suite</label>
              <select onchange="setPreviewProp('bespokeGem', this.value)" class="w-full px-3 py-2 bg-surface border border-outline-variant rounded font-body-sm">
                ${["Uncut Polki & Zambian Emerald", "GIA Solitaire Diamond", "Burmese Ruby & Meenakari"].map(g => `<option ${MODAL_UI.bespokeGem === g ? "selected" : ""}>${g}</option>`).join("")}
              </select>
            </div>
            <div>
              <label class="block font-label-sm text-on-surface-variant mb-1">Estimated Budget</label>
              <select onchange="setPreviewProp('bespokeBudget', this.value)" class="w-full px-3 py-2 bg-surface border border-outline-variant rounded font-body-sm">
                ${["₹2,50,000 – ₹4,50,000", "₹4,50,000 – ₹6,00,000", "₹6,00,000 – ₹15,00,000+"].map(b => `<option ${MODAL_UI.bespokeBudget === b ? "selected" : ""}>${b}</option>`).join("")}
              </select>
            </div>
          </div>
          <button onclick="showToast('Bespoke design brief dispatched to Jaipur Atelier')" class="px-6 py-2.5 bg-on-surface text-surface font-label-md rounded hover:bg-primary-container hover:text-on-primary-fixed transition-colors">Submit Bespoke Design Brief</button>
        </div>
        <div class="lg:col-span-5 border border-outline-variant bg-surface-container-low rounded-xl p-5 flex flex-col justify-between">
          <div>
            <span class="font-label-sm text-primary">LIVE BESPOKE SPEC</span>
            <h4 class="font-headline-sm mt-1 mb-3">${METAL_TONES[MODAL_UI.bespokeTone].label} ${MODAL_UI.bespokeType.toUpperCase()}</h4>
            <div class="aspect-[4/3] w-full rounded border border-outline-variant overflow-hidden mb-3 bg-surface">
              ${getJewelryArtworkSVG(MODAL_UI.bespokeType, MODAL_UI.bespokeTone, "w-full h-full")}
            </div>
            <div class="space-y-1.5 border-t border-outline-variant pt-3 font-body-sm text-[13px]">
              <div class="flex justify-between"><span class="text-on-surface-variant">Gemstones</span><span>${MODAL_UI.bespokeGem}</span></div>
              <div class="flex justify-between"><span class="text-on-surface-variant">Target Budget</span><span class="text-primary font-semibold">${MODAL_UI.bespokeBudget}</span></div>
              <div class="flex justify-between"><span class="text-on-surface-variant">Lead Time</span><span>4–6 Weeks (Gouache Approval Included)</span></div>
            </div>
          </div>
        </div>
      </div>`;
  }

  // 27. Private Consultation / Appointment / Bridal / Trunk Viewing (s4-2, s5-7, s5-8, s8-9)
  if (id === "s4-2" || id === "s5-7" || id === "s5-8" || id === "s8-9") {
    return `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div class="lg:col-span-7 space-y-4">
          <div class="grid grid-cols-2 gap-3">
            <input id="apt-patron" type="text" value="Ananya Singhania" class="px-3 py-2 bg-surface border border-outline-variant rounded font-body-sm">
            <select id="apt-city" class="px-3 py-2 bg-surface border border-outline-variant rounded font-body-sm">
              <option>Mumbai · Kala Ghoda</option>
              <option>New Delhi · Mehrauli</option>
              <option>Jaipur · Johari Bazaar</option>
              <option>Virtual Private Suite</option>
            </select>
          </div>
          <select id="apt-service" class="w-full px-3 py-2 bg-surface border border-outline-variant rounded font-body-sm">
            <option>${id === "s5-7" ? "Home / Suite Private Vault Viewing" : id === "s5-8" ? "Bridal Trousseau & Outfit Pairing" : "Private Gemologist Consultation"}</option>
            <option>Bespoke Diamond Commission</option>
          </select>
          <div class="grid grid-cols-2 gap-3">
            <input id="apt-date" type="date" value="2026-12-20" class="px-3 py-2 bg-surface border border-outline-variant rounded font-body-sm">
            <select id="apt-slot" class="px-3 py-2 bg-surface border border-outline-variant rounded font-body-sm">
              <option>11:30 AM</option><option>03:00 PM</option><option>05:30 PM</option>
            </select>
          </div>
          <button onclick="bookAppointmentSubmit()" class="px-6 py-2.5 bg-on-surface text-surface font-label-md rounded hover:bg-primary-container hover:text-on-primary-fixed transition-colors">Confirm Appointment</button>
        </div>
        <div class="lg:col-span-5 border border-outline-variant rounded-lg p-5 bg-surface-container-low space-y-3">
          <span class="font-label-sm text-primary">UPCOMING CONFIRMED VISITS (${AURELIA_STATE.appointments.length})</span>
          <div class="space-y-2 max-h-48 overflow-y-auto custom-scrollbar">
            ${AURELIA_STATE.appointments.map(a => `
              <div class="p-3 bg-surface border border-outline-variant rounded font-body-sm text-[13px]">
                <p class="font-semibold">${a.patron} · ${a.city}</p>
                <p class="text-on-surface-variant">${a.service} · ${a.date} (${a.slot})</p>
              </div>
            `).join("")}
          </div>
        </div>
      </div>`;
  }

  // 28. Interactive WhatsApp & Chat Concierge (s4-3, s8-11)
  if (id === "s4-3" || id === "s8-11") {
    return `
      <div class="max-w-lg mx-auto border border-outline-variant rounded-xl overflow-hidden bg-surface">
        <div class="px-4 py-3 bg-on-surface text-surface flex justify-between items-center">
          <span class="font-label-md">AURELIA WHATSAPP CONCIERGE · ONLINE</span>
          <span class="w-2 h-2 rounded-full bg-tertiary-fixed-dim sparkle-pulse"></span>
        </div>
        <div class="p-4 space-y-3 bg-surface-container-low max-h-64 overflow-y-auto custom-scrollbar font-body-sm text-[13px]">
          ${MODAL_UI.chatMessages.map(m => `
            <div class="p-3 rounded-lg max-w-[85%] ${m.from === "user" ? "bg-primary-fixed/45 ml-auto text-on-primary-fixed" : "bg-surface border border-outline-variant"}">${m.text}</div>
          `).join("")}
        </div>
        <div class="px-3 pt-2 flex flex-wrap gap-1.5 border-t border-outline-variant bg-surface">
          ${["IGI Certificate?", "Home Trial?", "Ring Size Kit"].map(chip => `
            <button onclick="sendChatReply('${chip}')" class="px-2.5 py-1 bg-surface-container-low border border-outline-variant rounded font-label-sm text-[10px] hover:border-primary">${chip}</button>
          `).join("")}
        </div>
        <div class="p-3 bg-surface flex gap-2">
          <input id="concierge-chat-input" type="text" placeholder="Ask our gemologist…" onkeydown="if(event.key==='Enter')sendChatReply()" class="flex-1 px-3 py-2 border border-outline-variant rounded font-body-sm">
          <button onclick="sendChatReply()" class="px-4 py-2 bg-on-surface text-surface font-label-sm rounded">Send</button>
        </div>
      </div>`;
  }

  // 29. Interactive Store Locator (s4-4)
  if (id === "s4-4") {
    const salons = [
      { city: "Mumbai · Kala Ghoda", addr: "18 Rope Walk Lane, Fort, Mumbai 400001", hrs: "11:00 AM – 8:00 PM · Valet Available" },
      { city: "New Delhi · Mehrauli", addr: "Ambawatta One, Seth Sarai, Mehrauli 110030", hrs: "11:30 AM – 8:00 PM · Bridal Lounge" },
      { city: "Jaipur · Johari Bazaar", addr: "Haveli Aurelia, MI Road, Jaipur 302001", hrs: "10:30 AM – 7:30 PM · Karigar Atelier" }
    ];
    return `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div class="lg:col-span-5 space-y-3">
          ${salons.map((s, idx) => `
            <div onclick="showToast('Selected ${s.city} Flagship')" class="cursor-pointer border rounded-lg p-3.5 transition-colors ${idx === 0 ? "border-primary-container bg-surface-container-low" : "border-outline-variant hover:border-primary"}">
              <h4 class="font-headline-sm text-[18px]">${s.city}</h4>
              <p class="font-body-sm text-[13px] text-on-surface-variant mt-0.5">${s.addr}</p>
              <p class="font-label-sm text-[10px] text-primary mt-1.5">${s.hrs}</p>
            </div>
          `).join("")}
        </div>
        <div class="lg:col-span-7 rounded-xl border border-outline-variant overflow-hidden bg-surface-container-low">
          ${getJewelryArtworkSVG("boutique", "22k", "w-full h-full")}
        </div>
      </div>`;
  }

  // 30. Newsletter & Restock Alerts (s4-5, s4-6)
  if (id === "s4-5" || id === "s4-6") {
    return `
      <div class="max-w-lg mx-auto border border-outline-variant rounded-xl p-6 bg-surface-container-low text-center space-y-4">
        <span class="font-label-sm text-primary">PRIVATE ARCHIVE &amp; DROP ALERTS</span>
        <h4 class="font-headline-md">${id === "s4-6" ? "New Arrival & Gold Drop Alerts" : "Trunk Show Invitations"}</h4>
        <div class="flex flex-wrap justify-center gap-2 text-[12px]">
          <label class="px-3 py-1.5 bg-surface border border-outline-variant rounded inline-flex items-center gap-1.5"><input type="checkbox" checked class="accent-[#755a24]"> Bridal Trunk Shows</label>
          <label class="px-3 py-1.5 bg-surface border border-outline-variant rounded inline-flex items-center gap-1.5"><input type="checkbox" checked class="accent-[#755a24]"> WhatsApp Restocks</label>
        </div>
        <div class="flex gap-2">
          <input type="email" value="ananya@singhania.in" class="flex-1 px-3 py-2.5 bg-surface border border-outline-variant rounded font-body-sm">
          <button onclick="showToast('Subscribed to Aurelia Private Alerts')" class="px-5 py-2.5 bg-on-surface text-surface font-label-md rounded">Subscribe</button>
        </div>
      </div>`;
  }

  // 31. Shoppable Editorial Social Gallery (s4-7, s5-6)
  if (id === "s4-7" || id === "s5-6") {
    return `
      <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
        ${CATALOG.slice(0, 4).map((p, i) => `
          <div class="group border border-outline-variant rounded-lg overflow-hidden bg-surface flex flex-col justify-between">
            <div class="relative aspect-square overflow-hidden bg-surface-container">
              ${getProductVisualHTML(p, { className: "w-full h-full object-cover group-hover:scale-105 transition-transform" })}
              <span class="absolute top-2 left-2 px-2 py-0.5 bg-on-surface/80 text-surface font-label-sm text-[9px] rounded">${id === "s5-6" ? "RED CARPET" : "@AURELIA.BRIDES"}</span>
            </div>
            <div class="p-2.5 flex items-center justify-between gap-1">
              <span class="font-body-sm text-[12px] truncate">${p.name.split(" ")[0]}</span>
              <button onclick="addToCart('${p.id}')" class="px-2 py-1 bg-on-surface text-surface font-label-sm text-[10px] rounded shrink-0">Shop</button>
            </div>
          </div>
        `).join("")}
      </div>`;
  }

  // 32. Aurelia Privé Loyalty & VIP Membership (s4-8)
  if (id === "s4-8") {
    const tiers = {
      collector: { name: "Collector Tier", min: "₹2L+ Patronage", perks: ["Complimentary Annual Polishing", "Priority Resize & Engraving", "Birthday Privilege ₹10,000"] },
      patron: { name: "Patron Privé", min: "₹10L+ Patronage", perks: ["Zero Making Charge on 1 Heirloom/Yr", "Home Armored Trunk Viewing", "Dedicated GIA Gemologist"] },
      royal: { name: "Royal Heirloom", min: "₹35L+ Patronage", perks: ["First Access to 1-of-1 Polki Vault", "Jaipur Atelier Design Immersion", "Complimentary Locker Insurance"] }
    };
    const t = tiers[MODAL_UI.priveTier];
    return `
      <div class="space-y-5">
        <div class="flex gap-2">
          ${Object.entries(tiers).map(([k, v]) => `
            <button onclick="setPreviewProp('priveTier','${k}')" class="flex-1 py-2 border rounded font-label-sm ${MODAL_UI.priveTier === k ? "bg-on-surface text-surface border-on-surface" : "border-outline-variant"}">${v.name}</button>
          `).join("")}
        </div>
        <div class="p-6 rounded-xl bg-on-surface text-surface border border-primary-container flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div class="space-y-2">
            <span class="font-label-sm text-primary-fixed-dim">${t.min}</span>
            <h3 class="font-headline-lg text-surface">${t.name}</h3>
            <ul class="space-y-1 font-body-sm text-surface/85 text-[13px]">
              ${t.perks.map(pk => `<li>✓ ${pk}</li>`).join("")}
            </ul>
          </div>
          <button onclick="showToast('Enrolled in ${t.name} Concierge')" class="px-6 py-3 bg-primary-container text-on-primary-fixed font-label-md rounded shrink-0">Activate Privé Card</button>
        </div>
      </div>`;
  }

  // 33. Brand Story, About Us & Craftsmanship (s5-1, s5-2, s8-5, s8-6)
  if (["s5-1", "s5-2", "s8-5", "s8-6"].includes(id)) {
    return `
      <div class="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div class="md:col-span-6 rounded-xl overflow-hidden border border-outline-variant bg-surface-container-low">
          ${getJewelryArtworkSVG("atelier", "22k", "w-full h-64")}
        </div>
        <div class="md:col-span-6 space-y-3">
          <span class="font-label-sm text-primary">JAIPUR ATELIER · EST. 1998</span>
          <h3 class="font-headline-md">${feature.name}</h3>
          <p class="font-body-sm text-on-surface-variant">${feature.desc}</p>
          <div class="grid grid-cols-2 gap-2 pt-2 font-body-sm text-[12px]">
            <div class="p-2.5 border border-outline-variant rounded bg-surface-container-low"><strong>01 · Gouache</strong><br>Hand-painted 1:1 scale</div>
            <div class="p-2.5 border border-outline-variant rounded bg-surface-container-low"><strong>02 · Kundan</strong><br>24K foil cold-fusion</div>
          </div>
        </div>
      </div>`;
  }

  // 34. Interactive Diamond 4Cs Education Lab (s5-3)
  if (id === "s5-3") {
    const colorMap = { D: "#ffffff", E: "#fcfdff", F: "#fafbfd", G: "#f8f7f2", H: "#f5f1e4", J: "#f0e8cf" };
    const scale = 0.7 + MODAL_UI.diamondCarat * 0.25;
    return `
      <div class="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div class="md:col-span-5 border border-outline-variant rounded-xl p-6 bg-surface-container-low flex flex-col items-center">
          <svg viewBox="0 0 180 180" class="w-44 h-44">
            <g transform="translate(90 90) scale(${scale}) translate(-90 -90)">
              <polygon points="90,22 146,66 124,148 56,148 34,66" fill="${colorMap[MODAL_UI.diamondColor]}" stroke="#92a7b5" stroke-width="2"/>
              <polygon points="90,22 118,66 90,144 62,66" fill="#ffffff" opacity="0.65"/>
              <line x1="34" y1="66" x2="146" y2="66" stroke="#b5c6d1" stroke-width="1.5"/>
            </g>
          </svg>
          <span class="font-label-sm text-primary mt-2">${MODAL_UI.diamondCarat.toFixed(1)} ct · Color ${MODAL_UI.diamondColor} · ${MODAL_UI.diamondClarity} · ${MODAL_UI.diamondCut}</span>
        </div>
        <div class="md:col-span-7 space-y-4">
          <div>
            <div class="flex justify-between font-label-sm mb-1"><span>CARAT WEIGHT</span><span>${MODAL_UI.diamondCarat.toFixed(1)} ct</span></div>
            <input type="range" min="0.5" max="3.0" step="0.1" value="${MODAL_UI.diamondCarat}" oninput="setPreviewProp('diamondCarat', Number(this.value))" class="w-full accent-[#755a24]">
          </div>
          <div>
            <span class="block font-label-sm mb-1.5">COLOR GRADE</span>
            <div class="flex gap-1.5">${["D", "E", "F", "G", "H", "J"].map(c => `<button onclick="setPreviewProp('diamondColor','${c}')" class="flex-1 py-1.5 border rounded font-label-sm ${MODAL_UI.diamondColor === c ? "bg-on-surface text-surface" : "border-outline-variant"}">${c}</button>`).join("")}</div>
          </div>
          <div>
            <span class="block font-label-sm mb-1.5">CLARITY</span>
            <div class="flex gap-1.5">${["FL", "VVS1", "VS1", "SI1"].map(cl => `<button onclick="setPreviewProp('diamondClarity','${cl}')" class="flex-1 py-1.5 border rounded font-label-sm ${MODAL_UI.diamondClarity === cl ? "bg-on-surface text-surface" : "border-outline-variant"}">${cl}</button>`).join("")}</div>
          </div>
        </div>
      </div>`;
  }

  // 35. Jewelry Care & Maintenance Guide (s5-4)
  if (id === "s5-4") {
    return `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 font-body-sm">
        <div class="border border-outline-variant rounded-lg p-4 bg-surface-container-low"><h4 class="font-headline-sm mb-1">Uncut Polki &amp; Jadau</h4><p class="text-on-surface-variant">Never submerge in ultrasonic water. Store flat in butter paper inside suede pouches away from perfume.</p></div>
        <div class="border border-outline-variant rounded-lg p-4 bg-surface-container-low"><h4 class="font-headline-sm mb-1">Zambian Emeralds</h4><p class="text-on-surface-variant">Wipe gently with dry microfiber after wear. Book complimentary annual cedar-oil conditioning at Aurelia.</p></div>
      </div>`;
  }

  // 36. Live Inner-Band Engraving Studio (s5-9)
  if (id === "s5-9") {
    const fontStyle = MODAL_UI.engravingStyle === "italic" ? "italic font-headline-md" : MODAL_UI.engravingStyle === "serif" ? "font-headline-md tracking-widest uppercase text-[20px]" : "font-label-lg tracking-[0.2em]";
    return `
      <div class="max-w-lg mx-auto space-y-4 text-center">
        <div class="p-8 border-2 border-primary-container rounded-xl bg-gradient-to-b from-surface-container-low to-primary-fixed/20">
          <span class="font-label-sm text-primary">LIVE INNER-BAND ENGRAVING</span>
          <p class="${fontStyle} text-on-surface mt-3">${MODAL_UI.engravingText || "YOUR INSCRIPTION"}</p>
        </div>
        <input type="text" maxlength="24" value="${MODAL_UI.engravingText}" oninput="MODAL_UI.engravingText=this.value; rerenderCurrentModal(); setTimeout(()=>{const el=document.getElementById('eng-in'); if(el){el.focus(); el.setSelectionRange(el.value.length,el.value.length);}},0)" id="eng-in" class="w-full px-3 py-2 border border-outline-variant rounded text-center font-body-sm">
        <div class="flex justify-center gap-2">
          ${[["italic", "Calligraphy"], ["serif", "Roman Serif"], ["sans", "Minimal Sans"]].map(([k, l]) => `
            <button onclick="setPreviewProp('engravingStyle','${k}')" class="px-3 py-1.5 border rounded font-label-sm ${MODAL_UI.engravingStyle === k ? "bg-on-surface text-surface" : "border-outline-variant"}">${l}</button>
          `).join("")}
        </div>
        <button onclick="showToast('Engraving \"${MODAL_UI.engravingText}\" locked for complimentary crafting')" class="px-6 py-2.5 bg-on-surface text-surface font-label-md rounded">Confirm Engraving</button>
      </div>`;
  }

  // 37. Limited Edition Collection Labels (s5-10)
  if (id === "s5-10") {
    return `
      <div class="max-w-md mx-auto border-2 border-primary-container rounded-xl p-6 bg-surface-container-low text-center space-y-3">
        <span class="px-3 py-1 bg-on-surface text-primary-fixed font-label-sm rounded">NUMBERED EDITION 01 OF 05</span>
        <h4 class="font-headline-md">Maharani Emerald Polki Suite</h4>
        <p class="font-body-sm text-on-surface-variant">Once all 5 numbered editions enter private collections, the original gouache mold is permanently retired to the Aurelia Vault.</p>
      </div>`;
  }

  // 38. Admin: Add, Edit & Delete Products (s6-1)
  if (id === "s6-1") {
    return `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div class="lg:col-span-5 border border-outline-variant rounded-lg p-4 bg-surface-container-low space-y-3">
          <span class="font-label-sm text-primary">ADD NEW ARCHIVE PIECE</span>
          <input id="adm-prod-name" type="text" placeholder="Piece Name (e.g. Tara Ruby Necklace)" class="w-full px-3 py-2 bg-surface border border-outline-variant rounded font-body-sm">
          <select id="adm-prod-col" class="w-full px-3 py-2 bg-surface border border-outline-variant rounded font-body-sm">
            <option>Bridal Polki</option><option>Solitaire Vault</option><option>Heritage Jadau</option>
          </select>
          <div class="grid grid-cols-2 gap-2">
            <input id="adm-prod-wt" type="number" value="28" placeholder="Net Gold (g)" class="px-3 py-2 bg-surface border border-outline-variant rounded font-body-sm">
            <input id="adm-prod-stone" type="number" value="85000" placeholder="Stone Value (₹)" class="px-3 py-2 bg-surface border border-outline-variant rounded font-body-sm">
          </div>
          <button onclick="submitNewCatalogProduct()" class="w-full py-2.5 bg-on-surface text-surface font-label-sm rounded hover:bg-primary-container hover:text-on-primary-fixed">Publish to Live Catalog</button>
        </div>
        <div class="lg:col-span-7 border border-outline-variant rounded-lg overflow-hidden">
          <div class="px-4 py-2.5 bg-surface-container-low border-b border-outline-variant font-label-md">LIVE CATALOG SKUS (${CATALOG.length})</div>
          <div class="divide-y divide-outline-variant max-h-64 overflow-y-auto custom-scrollbar font-body-sm text-[13px]">
            ${CATALOG.map((p, idx) => `
              <div class="px-4 py-2.5 flex justify-between items-center gap-2">
                <div class="min-w-0"><p class="font-semibold truncate">${p.name}</p><span class="text-[11px] text-outline">${p.sku} · ${p.netGoldWeight}g</span></div>
                <div class="flex items-center gap-3 shrink-0">
                  <span class="text-primary font-semibold">${formatPrice(calcPiecePrice(p))}</span>
                  ${CATALOG.length > 2 ? `<button onclick="CATALOG.splice(${idx},1); showToast('Removed SKU'); rerenderCurrentModal()" class="text-outline hover:text-error material-symbols-outlined text-[18px]">delete</button>` : ""}
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>`;
  }

  // 39. Admin: Manage Inventory & Vault Stock (s6-2)
  if (id === "s6-2") {
    return `
      <div class="border border-outline-variant rounded-lg overflow-hidden">
        <div class="px-4 py-3 bg-surface-container-low border-b border-outline-variant font-label-md">MULTI-BOUTIQUE VAULT INVENTORY</div>
        <div class="divide-y divide-outline-variant font-body-sm text-[13px]">
          ${CATALOG.slice(0, 5).map(p => `
            <div class="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div><p class="font-semibold">${p.name}</p><span class="text-[11px] text-outline">${p.sku}</span></div>
              <div class="flex flex-wrap gap-2">
                ${["Mumbai", "Delhi", "Jaipur"].map(city => `
                  <div class="flex items-center gap-1.5 px-2.5 py-1 border border-outline-variant rounded bg-surface-container-low">
                    <span class="text-[11px]">${city}:</span>
                    <button onclick="adjustStoreStock('${p.id}','${city}',-1)" class="px-1 font-bold">-</button>
                    <strong class="${p.stock[city] <= 1 ? "text-error" : "text-on-surface"}">${p.stock[city]}</strong>
                    <button onclick="adjustStoreStock('${p.id}','${city}',1)" class="px-1 font-bold">+</button>
                  </div>
                `).join("")}
              </div>
            </div>
          `).join("")}
        </div>
      </div>`;
  }

  // 40. Admin: Orders & Customers (s6-3)
  if (id === "s6-3") {
    return `
      <div class="border border-outline-variant rounded-lg overflow-hidden">
        <div class="px-4 py-3 bg-surface-container-low border-b border-outline-variant font-label-md">ORDER LIFECYCLE MANAGER (${AURELIA_STATE.orders.length})</div>
        <div class="divide-y divide-outline-variant font-body-sm text-[13px]">
          ${AURELIA_STATE.orders.map((o, idx) => `
            <div class="px-4 py-3 flex flex-wrap justify-between items-center gap-3">
              <div><span class="font-label-sm text-primary">${o.id}</span> · <strong>${o.patron}</strong><p class="text-[12px] text-on-surface-variant">${o.item} · ${formatPrice(o.amount)}</p></div>
              <select onchange="updateOrderStatus(${idx}, this.value)" class="px-2.5 py-1.5 border border-outline-variant rounded text-[12px] bg-surface">
                ${["Confirmed · Preparing Craft", "In Crafting", "BIS Hallmarking", "Armored Transit", "Hand-Delivered"].map(st => `<option ${o.status === st ? "selected" : ""}>${st}</option>`).join("")}
              </select>
            </div>
          `).join("")}
        </div>
      </div>`;
  }

  // 41. Admin: Live Gold-Rate Sync & Variant Pricing (s6-4)
  if (id === "s6-4") {
    const rates = getGoldRates();
    return `
      <div class="space-y-5">
        <div class="p-5 border border-primary-container rounded-xl bg-surface-container-low flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <span class="font-label-sm text-primary">LIVE BULLION SYNC ENGINE</span>
            <h4 class="font-headline-md mt-1">24K Rate: ${formatPrice(rates.r24)}/g</h4>
            <p class="font-body-sm text-on-surface-variant">22K: ${formatPrice(rates.r22)}/g · 18K: ${formatPrice(rates.r18)}/g (Auto-updates all 6 catalog pieces &amp; header ticker)</p>
          </div>
          <div class="flex items-center gap-2">
            <button onclick="setGlobalGoldRate(${rates.r24 - 150})" class="px-3 py-2 border border-outline-variant bg-surface rounded font-label-sm">-₹150/g</button>
            <button onclick="setGlobalGoldRate(${rates.r24 + 150})" class="px-3 py-2 bg-on-surface text-surface rounded font-label-sm">+₹150/g</button>
          </div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          ${CATALOG.slice(0, 3).map(p => `
            <div class="p-3.5 border border-outline-variant rounded-lg bg-surface">
              <p class="font-headline-sm text-[16px] truncate">${p.name}</p>
              <p class="font-label-sm text-primary mt-1">${formatPrice(calcPiecePrice(p))}</p>
              <p class="font-body-sm text-[11px] text-outline">${p.netGoldWeight}g Net Weight</p>
            </div>
          `).join("")}
        </div>
      </div>`;
  }

  // 42. Admin: Coupon Management (s6-5)
  if (id === "s6-5") {
    return `
      <div class="space-y-4">
        <div class="flex gap-2">
          <input id="new-coup-code" type="text" placeholder="Code (e.g. ROYAL15)" class="flex-1 px-3 py-2 border border-outline-variant rounded uppercase font-label-sm">
          <button onclick="const c=document.getElementById('new-coup-code').value.trim().toUpperCase(); if(c){AURELIA_STATE.coupons.unshift({code:c,label:'New Privilege Code',type:'percent',value:15,active:true}); showToast('Created '+c); rerenderCurrentModal()}" class="px-4 py-2 bg-on-surface text-surface font-label-sm rounded">Create 15% Code</button>
        </div>
        <div class="border border-outline-variant rounded-lg divide-y divide-outline-variant">
          ${AURELIA_STATE.coupons.map((c, idx) => `
            <div class="px-4 py-3 flex justify-between items-center font-body-sm">
              <div><strong>${c.code}</strong> · <span class="text-on-surface-variant">${c.label}</span></div>
              <button onclick="AURELIA_STATE.coupons[${idx}].active=!AURELIA_STATE.coupons[${idx}].active; rerenderCurrentModal()" class="px-3 py-1 rounded font-label-sm text-[11px] ${c.active ? "bg-tertiary-fixed text-on-tertiary-fixed" : "bg-surface-container text-outline"}">${c.active ? "Active" : "Paused"}</button>
            </div>
          `).join("")}
        </div>
      </div>`;
  }

  // 43. Admin: Appointments, Reviews, Banners (s6-6, s6-7, s6-8)
  if (id === "s6-6") {
    return `
      <div class="border border-outline-variant rounded-lg divide-y divide-outline-variant">
        <div class="px-4 py-3 bg-surface-container-low font-label-md">BOUTIQUE &amp; VIRTUAL APPOINTMENTS</div>
        ${AURELIA_STATE.appointments.map((a, idx) => `
          <div class="px-4 py-3 flex flex-wrap justify-between items-center gap-2 font-body-sm">
            <div><strong>${a.patron}</strong> · ${a.city}<p class="text-[12px] text-outline">${a.service} · ${a.date} at ${a.slot} (${a.stylist})</p></div>
            <button onclick="AURELIA_STATE.appointments[${idx}].status='Confirmed'; showToast('Confirmed & synced to stylist'); rerenderCurrentModal()" class="px-3 py-1 rounded font-label-sm text-[11px] ${a.status === "Confirmed" ? "bg-tertiary-fixed text-on-tertiary-fixed" : "bg-on-surface text-surface"}">${a.status}</button>
          </div>
        `).join("")}
      </div>`;
  }

  if (id === "s6-7") {
    return `
      <div class="border border-outline-variant rounded-lg divide-y divide-outline-variant">
        <div class="px-4 py-3 bg-surface-container-low font-label-md">PATRON REVIEW MODERATION QUEUE</div>
        ${AURELIA_STATE.reviews.map((r, idx) => `
          <div class="px-4 py-3 flex flex-wrap justify-between items-center gap-3 font-body-sm">
            <div class="max-w-lg"><strong>${r.patron}</strong> · <span class="text-primary">${r.item}</span><p class="text-[12px] text-on-surface-variant mt-0.5">"${r.text}"</p></div>
            <button onclick="AURELIA_STATE.reviews[${idx}].status='Published'; showToast('Review approved'); rerenderCurrentModal()" class="px-3 py-1 rounded font-label-sm text-[11px] ${r.status === "Published" ? "bg-tertiary-fixed text-on-tertiary-fixed" : "bg-on-surface text-surface"}">${r.status === "Published" ? "Published" : "Approve Review"}</button>
          </div>
        `).join("")}
      </div>`;
  }

  if (id === "s6-8") {
    return `
      <div class="border border-outline-variant rounded-lg divide-y divide-outline-variant">
        <div class="px-4 py-3 bg-surface-container-low font-label-md">HOMEPAGE CAMPAIGN BANNER SLOTS</div>
        ${AURELIA_STATE.banners.map((b, idx) => `
          <div class="px-4 py-3 flex justify-between items-center font-body-sm">
            <div><span class="font-label-sm text-primary">${b.slot}</span> · <strong>${b.title}</strong><p class="text-[12px] text-outline">${b.tag}</p></div>
            <button onclick="AURELIA_STATE.banners[${idx}].active=!AURELIA_STATE.banners[${idx}].active; showToast('Hero slot updated'); rerenderCurrentModal()" class="px-3 py-1 rounded font-label-sm text-[11px] ${b.active ? "bg-tertiary-fixed text-on-tertiary-fixed" : "border border-outline-variant"}">${b.active ? "Live" : "Scheduled"}</button>
          </div>
        `).join("")}
      </div>`;
  }

  // 44. Admin: Executive Sales Analytics with SVG Chart (s7-1)
  if (id === "s7-1") {
    return `
      <div class="space-y-5">
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div class="border border-outline-variant rounded-lg p-4 bg-surface-container-low"><span class="font-label-sm text-on-surface-variant">MONTHLY GMV</span><p class="font-headline-md mt-1">${formatPrice(14200000)}</p><span class="font-label-sm text-tertiary">+18.4% MoM</span></div>
          <div class="border border-outline-variant rounded-lg p-4 bg-surface-container-low"><span class="font-label-sm text-on-surface-variant">AVG ORDER VALUE</span><p class="font-headline-md mt-1">${formatPrice(248500)}</p><span class="font-label-sm text-primary">64 Orders</span></div>
          <div class="border border-outline-variant rounded-lg p-4 bg-surface-container-low"><span class="font-label-sm text-on-surface-variant">BOOKED SALONS</span><p class="font-headline-md mt-1">19</p><span class="font-label-sm text-on-surface-variant">74% Conversion</span></div>
          <div class="border border-outline-variant rounded-lg p-4 bg-error-container/30"><span class="font-label-sm text-error">VAULT LOW STOCK</span><p class="font-headline-md mt-1">2 SKUs</p><span class="font-label-sm text-error">Jaipur Restock</span></div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div class="md:col-span-7 border border-outline-variant rounded-lg p-4 bg-surface">
            <span class="font-label-sm text-on-surface-variant">REVENUE VELOCITY (LAST 6 MONTHS)</span>
            <svg viewBox="0 0 360 110" class="w-full h-32 mt-2">
              <polyline fill="none" stroke="#c9a86a" stroke-width="3" points="16,88 80,72 144,78 208,44 272,52 338,18"/>
              ${[[16,88,"Jul"],[80,72,"Aug"],[144,78,"Sep"],[208,44,"Oct"],[272,52,"Nov"],[338,18,"Dec"]].map(([x,y,m])=>`<circle cx="${x}" cy="${y}" r="4.5" fill="#755a24"/><text x="${x}" y="105" text-anchor="middle" fill="#7f7668" font-size="9">${m}</text>`).join("")}
            </svg>
          </div>
          <div class="md:col-span-5 border border-outline-variant rounded-lg p-4 bg-surface-container-low space-y-2.5 font-body-sm text-[12px]">
            <span class="font-label-sm text-on-surface-variant">REVENUE BY CATEGORY</span>
            ${[["Bridal Polki", 44], ["Solitaire Vault", 31], ["Heritage Jadau", 15], ["18K Contemporary", 10]].map(([c, pct]) => `
              <div><div class="flex justify-between mb-1"><span>${c}</span><strong>${pct}%</strong></div><div class="h-2 bg-surface-container-highest rounded overflow-hidden"><div class="h-full bg-primary-container" style="width:${pct}%"></div></div></div>
            `).join("")}
          </div>
        </div>
      </div>`;
  }

  // 45. Admin: Abandoned Cart Recovery (s7-2)
  if (id === "s7-2") {
    return `
      <div class="border border-outline-variant rounded-lg divide-y divide-outline-variant">
        <div class="px-4 py-3 bg-surface-container-low font-label-md">HIGH-VALUE ABANDONED CARTS</div>
        ${AURELIA_STATE.abandonedCarts.map((c, idx) => `
          <div class="px-4 py-3 flex flex-wrap justify-between items-center gap-3 font-body-sm">
            <div><strong>${c.patron}</strong> · <span class="text-outline">${c.hoursAgo}h ago</span><p class="text-[12px] text-primary">${c.item} · ${formatPrice(c.value)}</p></div>
            <button onclick="AURELIA_STATE.abandonedCarts[${idx}].nudged=true; showToast('WhatsApp concierge nudge sent to ${c.patron}'); rerenderCurrentModal()" class="px-3.5 py-1.5 rounded font-label-sm text-[11px] ${c.nudged ? "bg-tertiary-fixed text-on-tertiary-fixed" : "bg-on-surface text-surface"}">${c.nudged ? "✓ Concierge Nudged" : "Send WhatsApp Nudge"}</button>
          </div>
        `).join("")}
      </div>`;
  }

  // 46. Admin: Notifications, Tax/Payment, SSL Security (s7-3, s7-5, s7-6)
  if (id === "s7-3" || id === "s7-5" || id === "s7-6") {
    return `
      <div class="border border-outline-variant rounded-lg p-5 bg-surface-container-low space-y-4">
        <div class="flex justify-between items-center">
          <h4 class="font-headline-sm">${feature.name}</h4>
          <span class="px-2.5 py-0.5 bg-tertiary-fixed text-on-tertiary-fixed font-label-sm rounded">Active &amp; Verified</span>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 font-body-sm text-[13px]">
          <label class="p-3 bg-surface border border-outline-variant rounded flex items-center justify-between"><span>${id === "s7-3" ? "WhatsApp Karigar Stage Updates" : id === "s7-5" ? "Auto-Apply 3% Jewelry GST" : "Mandatory 3DS2 > ₹50,000"}</span><input type="checkbox" checked class="accent-[#755a24]"></label>
          <label class="p-3 bg-surface border border-outline-variant rounded flex items-center justify-between"><span>${id === "s7-3" ? "Armored Courier Live Link SMS" : id === "s7-5" ? "Sequel Logistics Insured API" : "PAN / Video KYC > ₹2,00,000"}</span><input type="checkbox" checked class="accent-[#755a24]"></label>
        </div>
        <button onclick="showToast('${feature.name} configuration synced')" class="px-5 py-2 bg-on-surface text-surface font-label-sm rounded">Save &amp; Test Rules</button>
      </div>`;
  }

  // 47. Recommended Pages: Bridal Suite Planner (s8-7)
  if (id === "s8-7") {
    const suites = {
      Mehndi: { piece: CATALOG[2], note: "Lightweight 22K floral Polki jhumkas paired with Basra seed pearls for effortless daytime movement." },
      Sangeet: { piece: CATALOG[4], note: "Articulated 18K diamond rivière engineered to catch stage chandeliers without snagging embroidery." },
      Pheras: { piece: CATALOG[0], note: "Heirloom uncut Polki & Zambian emerald choker sitting naturally above bridal velvet necklines." },
      Reception: { piece: CATALOG[1], note: "2.10ct D-VVS1 Platinum Solitaire paired with understated cocktail brilliance." }
    };
    const s = suites[MODAL_UI.bridalCeremony] || suites.Pheras;
    return `
      <div class="space-y-4">
        <div class="flex flex-wrap gap-2">
          ${Object.keys(suites).map(cer => `<button onclick="setPreviewProp('bridalCeremony','${cer}')" class="px-4 py-2 border rounded font-label-sm ${MODAL_UI.bridalCeremony === cer ? "bg-on-surface text-surface border-on-surface" : "border-outline-variant"}">${cer}</button>`).join("")}
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 gap-6 items-center border border-outline-variant rounded-xl p-5 bg-surface-container-low">
          <div class="md:col-span-5 aspect-[4/3] rounded overflow-hidden border border-outline-variant bg-surface">${getProductVisualHTML(s.piece, { className: "w-full h-full object-cover" })}</div>
          <div class="md:col-span-7 space-y-3">
            <span class="font-label-sm text-primary">${MODAL_UI.bridalCeremony.toUpperCase()} CURATION</span>
            <h4 class="font-headline-md">${s.piece.name}</h4>
            <p class="font-body-sm text-on-surface-variant">${s.note}</p>
            <p class="font-headline-sm text-primary">${formatPrice(calcPiecePrice(s.piece))}</p>
            <button onclick="addToCart('${s.piece.id}')" class="px-5 py-2 bg-on-surface text-surface font-label-sm rounded">Add to Bridal Trousseau Bag</button>
          </div>
        </div>
      </div>`;
  }

  // 48. Recommended Pages: Journal & Blog Reader (s8-10)
  if (id === "s8-10") {
    const articles = [
      { title: "Why Uncut Syndicate Polki Glows Differently in Candlelight", read: "4 min read", body: "Unlike machine-faceted brilliant diamonds, heritage Polki preserves the rough diamond's natural flat cleavage planes, backed by 24K Kundan gold foil for a soft, moonlit radiance." },
      { title: "Zambian vs Colombian Emeralds: A Bridal Collector's Field Guide", read: "6 min read", body: "Zambian emeralds offer remarkable clarity and a deep bluish-green undertone that harmonizes effortlessly with 22K warm yellow gold and crimson bridal silks." },
      { title: "Heirloom Care: Preserving Basra Pearls & Meenakari Across Generations", read: "3 min read", body: "Organic nacre thrives on breathable linen storage and zero exposure to hairspray, alcohol, or ultrasonic cleaners." }
    ];
    const art = articles[MODAL_UI.activeJournalIdx];
    return `
      <div class="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div class="md:col-span-5 space-y-2.5">
          ${articles.map((a, idx) => `
            <button onclick="setPreviewProp('activeJournalIdx', ${idx})" class="w-full text-left p-3.5 border rounded-lg transition-colors ${MODAL_UI.activeJournalIdx === idx ? "border-primary bg-surface-container-low" : "border-outline-variant"}">
              <span class="font-label-sm text-[10px] text-primary">${a.read}</span>
              <p class="font-headline-sm text-[16px] mt-0.5">${a.title}</p>
            </button>
          `).join("")}
        </div>
        <div class="md:col-span-7 border border-outline-variant rounded-xl p-6 bg-surface space-y-3">
          <span class="font-label-sm text-primary">AURELIA JOURNAL · ${art.read.toUpperCase()}</span>
          <h3 class="font-headline-md">${art.title}</h3>
          <p class="font-body-md text-on-surface-variant">${art.body}</p>
        </div>
      </div>`;
  }

  // 49. Recommended Pages: Searchable FAQ (s8-12), Privacy (s8-14), Terms (s8-15)
  if (id === "s8-12") {
    const faqs = [
      { q: "Are all Aurelia pieces BIS Hallmarked?", a: "Yes, every 18K and 22K gold jewel carries a laser-etched BIS 916 HUID hallmark and independent IGI/GIA certification." },
      { q: "How is high-value jewelry delivery insured?", a: "All orders ship via armored Sequel Logistics with 100% transit insurance until biometric or OTP hand-delivery." },
      { q: "Can I upgrade old family gold toward an Aurelia piece?", a: "Yes — use our Old Gold Exchange Estimator (S9·03) or visit any flagship for XRF spectrometer non-destructive purity testing." }
    ];
    return `
      <div class="space-y-3">
        ${faqs.map(f => `
          <details open class="border border-outline-variant rounded-lg p-4 bg-surface-container-low">
            <summary class="font-headline-sm text-[17px] cursor-pointer text-on-surface">${f.q}</summary>
            <p class="font-body-sm text-on-surface-variant mt-2">${f.a}</p>
          </details>
        `).join("")}
      </div>`;
  }

  if (id === "s8-14" || id === "s8-15") {
    return `
      <div class="border border-outline-variant rounded-lg p-5 bg-surface-container-low space-y-3 font-body-sm">
        <span class="font-label-sm text-primary">MAISON GOVERNANCE &amp; PATRON DISCRETION</span>
        <h4 class="font-headline-md">${feature.name}</h4>
        <p class="text-on-surface-variant">${id === "s8-14" ? "Aurelia encrypts all patron addresses, PAN KYC records, and trousseau wishlists under strict zero-sharing luxury confidentiality. Unbranded outer armored packaging guarantees complete doorstep discretion." : "All Aurelia creations carry a lifetime complimentary ultrasonic spa warranty, 15-day exchange on ready pieces, and transparent 100% prevailing gold-rate buyback."}</p>
      </div>`;
  }

  // ==================== SECTION 9 — NEW AI & ATELIER INNOVATIONS ====================

  // s9-1: Virtual AR Try-On Studio
  if (id === "s9-1") {
    const isRing = MODAL_UI.arPiece === "ring";
    return `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div class="lg:col-span-7 relative aspect-[4/3] rounded-xl overflow-hidden border border-outline-variant flex items-center justify-center" style="background: radial-gradient(circle at 50% 40%, #faf6f0, #dfd4c3);">
          <svg viewBox="0 0 400 300" class="w-full h-full">
            ${isRing ? `
              <path d="M120 300 L145 145 Q155 110 172 145 L178 190 L185 85 Q198 52 212 85 L215 185 L226 105 Q238 78 248 105 L245 198 L262 135 Q272 115 280 138 L272 300 Z" fill="${MODAL_UI.arSkinTone}" stroke="#b88e6d" stroke-width="1.5"/>
            ` : `
              <path d="M140 20 L150 95 Q115 145 40 190 L40 300 L360 300 L360 190 Q285 145 250 95 L260 20 Z" fill="${MODAL_UI.arSkinTone}" stroke="#b88e6d" stroke-width="1.5"/>
              <path d="M90 190 Q200 265 310 190 L360 300 L40 300 Z" fill="#5e1724"/>
            `}
          </svg>
          <div style="transform: translate(-50%, 0) scale(${MODAL_UI.arScale / 100});" class="absolute ${isRing ? "top-[40%] left-[59.2%] w-16 h-16" : "top-[32%] left-1/2 w-44 sm:w-56 h-36 sm:h-40"} pointer-events-none transition-transform">
            ${getJewelryArtworkSVG(isRing ? "ring" : "choker", "22k", "w-full h-full drop-shadow-md", true)}
          </div>
          <span class="absolute top-3 left-3 px-2.5 py-1 bg-on-surface/85 text-surface font-label-sm text-[10px] rounded">AR TRY-ON ACTIVE</span>
        </div>
        <div class="lg:col-span-5 space-y-4">
          <span class="font-label-sm text-primary">VIRTUAL TRY-ON STUDIO</span>
          <h4 class="font-headline-md">Live Proportion &amp; Skin-Tone Check</h4>
          <div class="flex gap-2">
            <button onclick="setPreviewProp('arPiece','ring')" class="flex-1 py-2 border rounded font-label-sm ${isRing ? "bg-on-surface text-surface" : "border-outline-variant"}">Ring on Hand</button>
            <button onclick="setPreviewProp('arPiece','choker')" class="flex-1 py-2 border rounded font-label-sm ${!isRing ? "bg-on-surface text-surface" : "border-outline-variant"}">Choker on Neckline</button>
          </div>
          <div>
            <div class="flex justify-between font-label-sm mb-1"><span>SCALE FIT</span><span>${MODAL_UI.arScale}%</span></div>
            <input type="range" min="70" max="135" value="${MODAL_UI.arScale}" oninput="setPreviewProp('arScale', Number(this.value))" class="w-full accent-[#755a24]">
          </div>
          <div>
            <span class="block font-label-sm mb-2">SKIN TONE LIGHTING</span>
            <div class="flex gap-3">
              ${[["#f0cfb4", "Porcelain"], ["#d8ad8a", "Warm Wheat"], ["#a97754", "Golden Olive"], ["#774b31", "Deep Rich"]].map(([hex, lbl]) => `
                <button onclick="setPreviewProp('arSkinTone','${hex}')" title="${lbl}" class="w-8 h-8 rounded-full border-2 ${MODAL_UI.arSkinTone === hex ? "border-on-surface scale-110" : "border-outline-variant"}" style="background:${hex}"></button>
              `).join("")}
            </div>
          </div>
          <button onclick="addToCart('${isRing ? "p2" : "p1"}')" class="w-full py-2.5 bg-on-surface text-surface font-label-md rounded">Add Fitted Piece to Bag</button>
        </div>
      </div>`;
  }

  // s9-2: 48-Hour Gold Rate Price Lock
  if (id === "s9-2") {
    const rates = getGoldRates();
    const grams = Math.round(MODAL_UI.lockBudget / rates.r22);
    const saved = Math.max(0, grams * MODAL_UI.lockSimDelta);
    return `
      <div class="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div class="md:col-span-7 space-y-4">
          <span class="font-label-sm text-primary">48-HOUR RATE SHIELD</span>
          <h4 class="font-headline-md">Lock Today's 22K Rate (${formatPrice(rates.r22)}/g)</h4>
          <p class="font-body-sm text-on-surface-variant">Reserve your wedding gold allocation with a 10% refundable deposit. If gold rises, you pay today's locked rate; if it drops, you automatically get the lower rate.</p>
          <div>
            <div class="flex justify-between font-label-sm mb-1"><span>TROUSSEAU ALLOCATION</span><span>${formatPrice(MODAL_UI.lockBudget)} (~${grams}g 22K)</span></div>
            <input type="range" min="200000" max="2000000" step="100000" value="${MODAL_UI.lockBudget}" oninput="setPreviewProp('lockBudget', Number(this.value))" class="w-full accent-[#755a24]">
          </div>
          <div>
            <div class="flex justify-between font-label-sm mb-1"><span>SIMULATE MARKET MOVE</span><span>${MODAL_UI.lockSimDelta >= 0 ? "+" : ""}${formatPrice(MODAL_UI.lockSimDelta)}/g</span></div>
            <input type="range" min="-300" max="600" step="50" value="${MODAL_UI.lockSimDelta}" oninput="setPreviewProp('lockSimDelta', Number(this.value))" class="w-full accent-[#755a24]">
          </div>
        </div>
        <div class="md:col-span-5 border border-primary-container rounded-xl p-5 bg-surface-container-low space-y-3">
          <div class="flex justify-between font-body-sm"><span>10% Refundable Deposit</span><strong>${formatPrice(MODAL_UI.lockBudget * 0.1)}</strong></div>
          <div class="flex justify-between font-body-sm"><span>You Save If Gold Moves</span><strong class="text-tertiary">${formatPrice(saved)}</strong></div>
          <button onclick="MODAL_UI.lockActive=true; showToast('48-Hour 22K Gold Rate Locked!'); rerenderCurrentModal()" class="w-full py-3 font-label-md rounded ${MODAL_UI.lockActive ? "bg-tertiary text-on-tertiary" : "bg-on-surface text-surface"}">${MODAL_UI.lockActive ? "✓ Rate Locked for 47h 59m" : "Lock Today's Gold Rate"}</button>
        </div>
      </div>`;
  }

  // s9-3: Old Gold Exchange & Purity Estimator
  if (id === "s9-3") {
    const r24 = getGoldRates().r24;
    const purityRatio = MODAL_UI.oldGoldKarat / 24;
    const meltValue = Math.round(MODAL_UI.oldGoldGrams * r24 * purityRatio);
    const upgradeBonus = Math.round(meltValue * 0.02);
    return `
      <div class="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div class="md:col-span-6 space-y-4">
          <span class="font-label-sm text-primary">ZERO-DEDUCTION EXCHANGE</span>
          <h4 class="font-headline-md">Old Gold Value Estimator</h4>
          <div>
            <div class="flex justify-between font-label-sm mb-1"><span>OLD JEWELRY WEIGHT</span><span>${MODAL_UI.oldGoldGrams} grams</span></div>
            <input type="range" min="5" max="120" step="1" value="${MODAL_UI.oldGoldGrams}" oninput="setPreviewProp('oldGoldGrams', Number(this.value))" class="w-full accent-[#755a24]">
          </div>
          <div class="flex gap-2">
            ${[24, 22, 20, 18, 14].map(k => `<button onclick="setPreviewProp('oldGoldKarat', ${k})" class="flex-1 py-2 border rounded font-label-sm ${MODAL_UI.oldGoldKarat === k ? "bg-on-surface text-surface" : "border-outline-variant"}">${k}K</button>`).join("")}
          </div>
        </div>
        <div class="md:col-span-6 border border-outline-variant rounded-xl p-5 bg-surface-container-low space-y-3">
          <div class="flex justify-between font-body-sm"><span>100% Meltdown Value (${MODAL_UI.oldGoldKarat}K)</span><span>${formatPrice(meltValue)}</span></div>
          <div class="flex justify-between font-body-sm text-tertiary"><span>Aurelia Upgrade Bonus (+2%)</span><span>+${formatPrice(upgradeBonus)}</span></div>
          <div class="flex justify-between font-headline-md pt-2 border-t border-outline-variant"><span>Exchange Credit</span><span class="text-primary">${formatPrice(meltValue + upgradeBonus)}</span></div>
          <button onclick="showToast('Exchange credit locked for your salon visit')" class="w-full py-2.5 bg-on-surface text-surface font-label-sm rounded">Apply Credit Toward New Heirloom</button>
        </div>
      </div>`;
  }

  // s9-4: Heirloom Provenance Digital Passport
  if (id === "s9-4") {
    return `
      <div class="border border-primary-container rounded-xl p-6 bg-surface-container-low space-y-5">
        <div class="flex flex-wrap justify-between items-center gap-3 border-b border-outline-variant pb-4">
          <div>
            <span class="font-label-sm text-primary">DIGITAL PROVENANCE LEDGER · #AUR-PASS-104</span>
            <h4 class="font-headline-md mt-0.5">Noor Polki &amp; Emerald Choker</h4>
          </div>
          <span class="px-3 py-1 bg-on-surface text-primary-fixed font-label-sm rounded">VERIFIED IMMUTABLE</span>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 font-body-sm text-[13px]">
          <div class="p-3.5 bg-surface border border-outline-variant rounded-lg"><span class="font-label-sm text-[10px] text-outline">01 · ORIGIN</span><p class="font-semibold mt-1">Zambian Kagem Mine &amp; Kimberley Polki</p></div>
          <div class="p-3.5 bg-surface border border-outline-variant rounded-lg"><span class="font-label-sm text-[10px] text-outline">02 · KARIGAR</span><p class="font-semibold mt-1">Ustad Karim Khan (Jaipur · 142 Hrs)</p></div>
          <div class="p-3.5 bg-surface border border-outline-variant rounded-lg"><span class="font-label-sm text-[10px] text-outline">03 · ASSAY HUID</span><p class="font-semibold mt-1">BIS 916 · A9F82K</p></div>
          <div class="p-3.5 bg-surface border border-outline-variant rounded-lg"><span class="font-label-sm text-[10px] text-outline">04 · PATRONAGE</span><p class="font-semibold mt-1">Registered to Singhania Family Vault</p></div>
        </div>
        <div class="flex justify-end">
          <button onclick="showToast('Heirloom ownership transfer certificate ready')" class="px-4 py-2 border border-on-surface font-label-sm rounded hover:bg-on-surface hover:text-surface transition-colors">Transfer Heirloom Title</button>
        </div>
      </div>`;
  }

  // s9-5: AI Bridal Ensemble & Trousseau Stylist
  if (id === "s9-5") {
    const recMap = {
      "Crimson Velvet": { piece: CATALOG[0], tip: "Emerald drops create regal contrast against deep crimson silk while 22K gold echoes zari borders." },
      "Ivory Tissue": { piece: CATALOG[2], tip: "Basra pearl jhumkas and champagne gold keep ivory tissue airy, luminous, and timeless." },
      "Emerald Banarasi": { piece: CATALOG[4], tip: "Clean diamond brilliance cuts through jewel-toned silk without competing with heavy brocade." },
      "Blush Rose": { piece: CATALOG[1], tip: "Cool platinum and D-color solitaire facets elevate pastel rose undertones effortlessly." }
    };
    const r = recMap[MODAL_UI.aiLehenga] || recMap["Crimson Velvet"];
    return `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div class="lg:col-span-6 space-y-4">
          <span class="font-label-sm text-primary">AI TROUSSEAU STYLIST</span>
          <h4 class="font-headline-md">Match Your Bridal Silhouette</h4>
          <div>
            <span class="block font-label-sm mb-2">LEHENGA / SAREE PALETTE</span>
            <div class="grid grid-cols-2 gap-2">
              ${Object.keys(recMap).map(hue => `<button onclick="setPreviewProp('aiLehenga','${hue}')" class="p-2.5 border rounded font-label-sm text-[11px] ${MODAL_UI.aiLehenga === hue ? "bg-on-surface text-surface" : "border-outline-variant"}">${hue}</button>`).join("")}
            </div>
          </div>
          <div>
            <span class="block font-label-sm mb-2">BLOUSE NECKLINE</span>
            <div class="flex gap-2">
              ${["Deep Sweetheart", "Round Collar", "High Bandhgala"].map(nk => `<button onclick="setPreviewProp('aiNeckline','${nk}')" class="flex-1 py-2 border rounded font-label-sm text-[10px] ${MODAL_UI.aiNeckline === nk ? "border-primary bg-surface-container-low text-primary" : "border-outline-variant"}">${nk}</button>`).join("")}
            </div>
          </div>
        </div>
        <div class="lg:col-span-6 border border-outline-variant rounded-xl p-5 bg-surface-container-low space-y-3">
          <span class="font-label-sm text-primary">RECOMMENDED PAIRING FOR ${MODAL_UI.aiNeckline.toUpperCase()}</span>
          <div class="flex gap-4 items-center">
            <div class="w-24 h-24 rounded overflow-hidden border border-outline-variant shrink-0 bg-surface">${getProductVisualHTML(r.piece, { className: "w-full h-full object-cover" })}</div>
            <div>
              <h4 class="font-headline-sm">${r.piece.name}</h4>
              <p class="font-body-sm text-[13px] text-on-surface-variant mt-1">${r.tip}</p>
            </div>
          </div>
          <button onclick="addToCart('${r.piece.id}')" class="w-full py-2.5 bg-on-surface text-surface font-label-sm rounded">Add Recommended Piece (${formatPrice(calcPiecePrice(r.piece))})</button>
        </div>
      </div>`;
  }

  // s9-6: Live Vault Macro Video Concierge
  if (id === "s9-6") {
    const bgMap = { daylight: "#f4f1ea", candlelight: "#291e16", spotlight: "#121315" };
    return `
      <div class="space-y-4">
        <div class="relative rounded-xl overflow-hidden border border-outline-variant p-8 flex flex-col items-center justify-center min-h-[260px] transition-colors" style="background:${bgMap[MODAL_UI.vaultLighting]}">
          <div class="absolute top-3 left-3 flex items-center gap-2 px-3 py-1 bg-on-surface/80 text-surface rounded font-label-sm text-[10px]">
            <span class="w-2 h-2 rounded-full bg-error sparkle-pulse"></span> LIVE · MUMBAI VAULT CAM 02
          </div>
          <div class="w-56 h-44">${getJewelryArtworkSVG("ring", "platinum", "w-full h-full")}</div>
          <p class="font-label-sm mt-2 ${MODAL_UI.vaultLighting === "daylight" ? "text-on-surface" : "text-primary-fixed"}">Inspecting Evara 2.10ct Solitaire under ${MODAL_UI.vaultLighting.toUpperCase()} light</p>
        </div>
        <div class="flex flex-wrap justify-between items-center gap-3">
          <div class="flex gap-2">
            ${[["daylight", "Natural Daylight"], ["candlelight", "Warm Candlelight"], ["spotlight", "Diamond Fire Spot"]].map(([k, l]) => `
              <button onclick="setPreviewProp('vaultLighting','${k}')" class="px-3.5 py-2 border rounded font-label-sm ${MODAL_UI.vaultLighting === k ? "bg-on-surface text-surface" : "border-outline-variant"}">${l}</button>
            `).join("")}
          </div>
          <button onclick="showToast('Encrypted Zoom/WhatsApp Vault link generated')" class="px-5 py-2 bg-primary-container text-on-primary-fixed font-label-sm rounded">Request 1-on-1 Vault Session</button>
        </div>
      </div>`;
  }

  return `<div class="p-6 text-center font-body-sm text-on-surface-variant">${feature.desc}</div>`;
}
