/**
 * AURELIA Digital Blueprint — Explorer Rendering, Navigation & Scope Planner
 */

const CATEGORY_THEMES = {
  "Storefront": {
    accent: "#C8922A",
    badgeBg: "#FFF5DF",
    badgeText: "#78510B",
    badgeBorder: "#E8C782",
    cardTint: "#FFFDF8",
    icon: "storefront"
  },
  "Luxury Brand": {
    accent: "#1E7A58",
    badgeBg: "#E6F5EE",
    badgeText: "#105039",
    badgeBorder: "#9AD1BC",
    cardTint: "#F9FDFA",
    icon: "diamond"
  },
  "Admin Panel": {
    accent: "#265B99",
    badgeBg: "#E8F1FC",
    badgeText: "#183F6E",
    badgeBorder: "#A7C5E8",
    cardTint: "#F9FBFF",
    icon: "admin_panel_settings"
  },
  "Recommended Pages": {
    accent: "#9E2F49",
    badgeBg: "#FCECEF",
    badgeText: "#741C31",
    badgeBorder: "#E5A8B6",
    cardTint: "#FFF9FA",
    icon: "auto_stories"
  },
  "Innovations": {
    accent: "#6E3894",
    badgeBg: "#F3EAF9",
    badgeText: "#4B206A",
    badgeBorder: "#CBAFE0",
    cardTint: "#FCF9FF",
    icon: "auto_awesome"
  }
};

function getCategoryTheme(cat) {
  return CATEGORY_THEMES[cat] || CATEGORY_THEMES["Storefront"];
}

const CATEGORY_PILLS = [
  { key: "All", label: "All Features" },
  { key: "Storefront", label: "Storefront" },
  { key: "Luxury Brand", label: "Luxury Brand" },
  { key: "Admin Panel", label: "Admin Panel" },
  { key: "Recommended Pages", label: "Recommended Pages" },
  { key: "Innovations", label: "AI & Atelier Additions" }
];

function saveShortlist() {
  localStorage.setItem("aurelia_scope_v2", JSON.stringify([...AURELIA_STATE.shortlist]));
}

function syncHeaderState() {
  const rates = getGoldRates();
  const ticker = document.getElementById("header-gold-ticker");
  if (ticker) {
    ticker.textContent = `24K: ${formatPrice(rates.r24)}/g · 22K: ${formatPrice(rates.r22)}/g · 18K: ${formatPrice(rates.r18)}/g`;
  }
  const bagQty = AURELIA_STATE.cart.reduce((sum, x) => sum + x.qty, 0);
  const bagEl = document.getElementById("bag-count");
  if (bagEl) bagEl.textContent = bagQty;

  const wishEl = document.getElementById("wishlist-count");
  if (wishEl) wishEl.textContent = AURELIA_STATE.wishlist.length;

  const scopeEl = document.getElementById("scope-count");
  if (scopeEl) scopeEl.textContent = AURELIA_STATE.shortlist.size;

  const slBtn = document.getElementById("shortlist-filter-btn");
  if (slBtn) {
    if (AURELIA_STATE.shortlistOnly) {
      slBtn.classList.add("bg-on-surface", "text-surface", "border-on-surface");
      slBtn.classList.remove("bg-surface", "text-on-surface-variant", "border-outline-variant");
    } else {
      slBtn.classList.remove("bg-on-surface", "text-surface", "border-on-surface");
      slBtn.classList.add("bg-surface", "text-on-surface-variant", "border-outline-variant");
    }
  }
  syncModalScopeButton();
}

function renderCategoryPills() {
  const activeFilter = document.getElementById("category-filter").value;
  const wrap = document.getElementById("category-pills");
  if (!wrap) return;
  wrap.innerHTML = CATEGORY_PILLS.map(pill => {
    const count = pill.key === "All"
      ? ALL_FEATURES.length
      : ALL_FEATURES.filter(f => f.cat === pill.key).length;
    const isActive = activeFilter === pill.key;
    const theme = pill.key === "All" ? null : getCategoryTheme(pill.key);
    const activeStyle = isActive
      ? (theme ? `background:${theme.badgeText}; border-color:${theme.badgeText}; color:#ffffff;` : `background:#1b1c1a; border-color:#1b1c1a; color:#ffffff;`)
      : `background:#ffffff; border-color:#d8cebe; color:#3e3830;`;
    return `
      <button onclick="selectCategoryPill('${pill.key}')" style="${activeStyle}" class="shrink-0 px-3.5 py-1.5 rounded-full font-label-sm text-[11px] border transition-all inline-flex items-center gap-2 hover:shadow-sm">
        ${theme ? `<span class="w-2 h-2 rounded-full shrink-0" style="background:${isActive ? "#ffffff" : theme.accent}"></span>` : ""}
        <span>${pill.label}</span>
        <span class="opacity-75">${count}</span>
      </button>`;
  }).join("");
}

function renderSectionJumpRail() {
  const rail = document.getElementById("section-jump-rail");
  if (!rail) return;
  const label = `<span class="font-label-sm text-[10px] text-outline shrink-0 mr-1">JUMP TO:</span>`;
  rail.innerHTML = label + SECTIONS.map(s => {
    const theme = getCategoryTheme(s.filterGroup);
    return `
      <a href="#${s.id}" class="shrink-0 px-2.5 py-1 rounded bg-white border border-[#d8cebe] font-label-sm text-[10px] text-[#3e3830] hover:border-[#1b1c1a] transition-colors inline-flex items-center gap-1.5">
        <span class="w-1.5 h-1.5 rounded-full shrink-0" style="background:${theme.accent}"></span>
        <span>${s.shortLabel}</span>
      </a>`;
  }).join("");
}

window.selectCategoryPill = function (catKey) {
  document.getElementById("category-filter").value = catKey;
  renderExplorer();
};

window.toggleShortlistOnly = function () {
  AURELIA_STATE.shortlistOnly = !AURELIA_STATE.shortlistOnly;
  syncHeaderState();
  renderExplorer();
};

window.clearSearchInput = function () {
  document.getElementById("feature-search").value = "";
  renderExplorer();
};

window.toggleFeatureScope = function (id, e) {
  if (e) e.stopPropagation();
  const f = ALL_FEATURES.find(x => x.id === id);
  if (!f) return;
  if (AURELIA_STATE.shortlist.has(id)) {
    AURELIA_STATE.shortlist.delete(id);
    showToast(`Removed "${f.name}" from build scope`);
  } else {
    AURELIA_STATE.shortlist.add(id);
    showToast(`Added "${f.name}" to build scope`);
  }
  saveShortlist();
  syncHeaderState();
  renderExplorer();
  renderScopeDrawerBody();
};

window.toggleCurrentFeatureScope = function () {
  if (AURELIA_STATE.activeModalId) {
    toggleFeatureScope(AURELIA_STATE.activeModalId);
  }
};

function syncModalScopeButton() {
  const btn = document.getElementById("modal-scope-btn");
  if (!btn || !AURELIA_STATE.activeModalId) return;
  const saved = AURELIA_STATE.shortlist.has(AURELIA_STATE.activeModalId);
  btn.innerHTML = saved
    ? `<span class="material-symbols-outlined material-symbols-filled text-[16px] text-primary">bookmark_added</span><span class="hidden sm:inline">Shortlisted</span>`
    : `<span class="material-symbols-outlined text-[16px]">bookmark_add</span><span class="hidden sm:inline">Add to Scope</span>`;
}

function renderExplorer() {
  const searchEl = document.getElementById("feature-search");
  const query = searchEl.value.trim().toLowerCase();
  const clearBtn = document.getElementById("clear-search-btn");
  if (clearBtn) clearBtn.classList.toggle("hidden", query.length === 0);

  const filter = document.getElementById("category-filter").value;
  const container = document.getElementById("sections-container");
  const emptyState = document.getElementById("empty-state");

  renderCategoryPills();
  container.innerHTML = "";
  let totalVisible = 0;

  SECTIONS.forEach(section => {
    if (filter !== "All" && section.filterGroup !== filter) return;

    const matchedFeatures = section.features.filter(f => {
      if (AURELIA_STATE.shortlistOnly && !AURELIA_STATE.shortlist.has(f.id)) return false;
      if (!query) return true;
      return f.name.toLowerCase().includes(query) ||
        f.desc.toLowerCase().includes(query) ||
        f.cat.toLowerCase().includes(query) ||
        f.code.toLowerCase().includes(query);
    });

    if (matchedFeatures.length === 0) return;
    totalVisible += matchedFeatures.length;

    const theme = getCategoryTheme(section.filterGroup);
    const sectionEl = document.createElement("section");
    sectionEl.id = section.id;
    sectionEl.className = "space-y-space-md scroll-mt-24";

    sectionEl.innerHTML = `
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3.5 border-b-2" style="border-color:${theme.badgeBorder}">
        <div class="flex items-center gap-3">
          <span class="w-1.5 h-6 rounded-full shrink-0" style="background:${theme.accent}"></span>
          <span class="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border" style="background:${theme.badgeBg}; color:${theme.badgeText}; border-color:${theme.badgeBorder}">
            <span class="material-symbols-outlined text-[16px]">${theme.icon}</span>
          </span>
          <h2 class="font-label-md text-[12px] sm:text-[13px] text-[#181715] font-semibold tracking-widest">${section.title}</h2>
        </div>
        <span class="px-2.5 py-1 rounded-full font-label-sm text-[10px] border self-start sm:self-auto" style="background:${theme.badgeBg}; color:${theme.badgeText}; border-color:${theme.badgeBorder}">${matchedFeatures.length} ${matchedFeatures.length === 1 ? "feature" : "features"}</span>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
        ${matchedFeatures.map(f => {
          const isSaved = AURELIA_STATE.shortlist.has(f.id);
          const ft = getCategoryTheme(f.cat);
          return `
            <article onclick="openPreviewById('${f.id}')" style="border-top: 3px solid ${ft.accent};" class="group cursor-pointer bg-white border border-[#DCD3C4] rounded-xl p-5 flex flex-col justify-between card-hover">
              <div>
                <div class="flex items-center justify-between gap-2 mb-3.5">
                  <div class="flex items-center gap-1.5 min-w-0">
                    <span style="background:${ft.badgeBg}; color:${ft.badgeText}; border-color:${ft.badgeBorder};" class="px-2.5 py-0.5 border rounded-md font-label-sm text-[10px] truncate">${f.cat}</span>
                    ${f.isNew ? `<span class="px-1.5 py-0.5 bg-[#1B1C1A] text-[#FFDEA4] rounded font-label-sm text-[9px] font-bold">NEW</span>` : ""}
                  </div>
                  <div class="flex items-center gap-1 shrink-0">
                    <span class="font-label-sm text-[10px] text-[#5F574D] font-semibold">${f.code}</span>
                    <button onclick="toggleFeatureScope('${f.id}', event)" title="${isSaved ? "Remove from Build Scope" : "Add to Build Scope"}" class="p-1 rounded hover:bg-[#F2EDE4] transition-colors ${isSaved ? "text-[#78510B]" : "text-[#7A7165] hover:text-[#1B1C1A]"}">
                      <span class="material-symbols-outlined text-[18px] ${isSaved ? "material-symbols-filled" : ""}">${isSaved ? "bookmark_added" : "bookmark_add"}</span>
                    </button>
                  </div>
                </div>
                <div class="flex items-start gap-3 mb-2.5">
                  <div style="background:${ft.badgeBg}; color:${ft.badgeText}; border-color:${ft.badgeBorder};" class="w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                    <span class="material-symbols-outlined text-[24px]">${f.icon || ft.icon}</span>
                  </div>
                  <h3 class="font-headline-sm text-[19px] leading-[25px] font-semibold text-[#181715] group-hover:underline decoration-1 underline-offset-4">${f.name}</h3>
                </div>
                <p class="font-body-sm text-[13.5px] leading-[21px] text-[#4C453B] mb-5">${f.desc}</p>
              </div>
              <div class="pt-3 border-t border-[#EFEAE0] flex items-center justify-between">
                <span style="color:${ft.badgeText};" class="font-label-md text-[11px] font-semibold tracking-wider inline-flex items-center gap-1">
                  View live preview <span class="transition-transform group-hover:translate-x-1">→</span>
                </span>
              </div>
            </article>
          `;
        }).join("")}
      </div>
    `;
    container.appendChild(sectionEl);
  });

  if (totalVisible === 0) {
    emptyState.classList.remove("hidden");
  } else {
    emptyState.classList.add("hidden");
  }
}

window.resetExplorerFilters = function () {
  document.getElementById("feature-search").value = "";
  document.getElementById("category-filter").value = "All";
  AURELIA_STATE.shortlistOnly = false;
  syncHeaderState();
  renderExplorer();
};

// Toast Notification
let toastTimeout;
window.showToast = function (msg) {
  const toast = document.getElementById("toast");
  document.getElementById("toast-message").textContent = msg;
  toast.classList.remove("hidden");
  toast.classList.add("flex");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.add("hidden");
    toast.classList.remove("flex");
  }, 3200);
};

// Modal Controls
window.openPreviewById = function (id) {
  const idx = ALL_FEATURES.findIndex(f => f.id === id);
  if (idx < 0) return;
  const feature = ALL_FEATURES[idx];
  AURELIA_STATE.activeModalId = id;

  const theme = getCategoryTheme(feature.cat);
  const badge = document.getElementById("modal-category-badge");
  badge.textContent = feature.cat;
  badge.style.background = theme.badgeBg;
  badge.style.color = theme.badgeText;
  badge.style.borderColor = theme.badgeBorder;
  const iconWrap = document.getElementById("modal-feature-icon-wrap");
  const iconEl = document.getElementById("modal-feature-icon");
  if (iconWrap && iconEl) {
    iconWrap.style.background = theme.badgeBg;
    iconWrap.style.color = theme.badgeText;
    iconWrap.style.borderColor = theme.badgeBorder;
    iconEl.textContent = feature.icon || theme.icon;
  }
  document.getElementById("modal-feature-code").textContent = feature.code;
  document.getElementById("modal-title").textContent = feature.name;
  document.getElementById("modal-step-counter").textContent = `${idx + 1} / ${ALL_FEATURES.length}`;
  document.getElementById("modal-body").innerHTML = getPreviewHTML(feature);
  syncModalScopeButton();

  const modal = document.getElementById("preview-modal");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  document.body.style.overflow = "hidden";
};

window.navigateModal = function (delta) {
  if (!AURELIA_STATE.activeModalId) return;
  const idx = ALL_FEATURES.findIndex(f => f.id === AURELIA_STATE.activeModalId);
  if (idx < 0) return;
  const nextIdx = (idx + delta + ALL_FEATURES.length) % ALL_FEATURES.length;
  openPreviewById(ALL_FEATURES[nextIdx].id);
};

window.closeModal = function () {
  const modal = document.getElementById("preview-modal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
  AURELIA_STATE.activeModalId = null;
  document.body.style.overflow = "";
};

// Scope Drawer Controls
function renderScopeDrawerBody() {
  const body = document.getElementById("scope-drawer-body");
  if (!body) return;
  const items = ALL_FEATURES.filter(f => AURELIA_STATE.shortlist.has(f.id));
  if (items.length === 0) {
    body.innerHTML = `
      <div class="text-center py-12 space-y-3 border border-outline-variant rounded-xl bg-surface-container-low p-6">
        <span class="material-symbols-outlined text-outline text-[36px]">bookmark_add</span>
        <h4 class="font-headline-sm">No features shortlisted yet</h4>
        <p class="font-body-sm text-on-surface-variant">Tap the bookmark icon on any feature card (or inside a live preview) to assemble your custom jewelry build specification.</p>
      </div>`;
    return;
  }

  body.innerHTML = `
    <div class="p-3.5 border border-primary-container/50 bg-primary-fixed/20 rounded-lg flex justify-between items-center font-body-sm">
      <span>Selected Blueprint Scope</span>
      <strong class="text-primary">${items.length} / ${ALL_FEATURES.length} features</strong>
    </div>
    <div class="space-y-2.5">
      ${items.map(f => `
        <div class="p-3 border border-outline-variant rounded-lg bg-surface flex items-start justify-between gap-3">
          <div onclick="closeScopeDrawer(); openPreviewById('${f.id}')" class="cursor-pointer min-w-0">
            <span class="font-label-sm text-[10px] text-primary">${f.code} · ${f.cat}</span>
            <p class="font-headline-sm text-[16px] text-on-surface leading-snug">${f.name}</p>
          </div>
          <button onclick="toggleFeatureScope('${f.id}')" class="text-outline hover:text-error p-1 shrink-0" title="Remove">
            <span class="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>
      `).join("")}
    </div>`;
}

window.openScopeDrawer = function () {
  renderScopeDrawerBody();
  const drawer = document.getElementById("scope-drawer");
  drawer.classList.remove("hidden");
  drawer.classList.add("flex");
};

window.closeScopeDrawer = function () {
  const drawer = document.getElementById("scope-drawer");
  drawer.classList.add("hidden");
  drawer.classList.remove("flex");
};

window.clearScope = function () {
  AURELIA_STATE.shortlist.clear();
  saveShortlist();
  syncHeaderState();
  renderExplorer();
  renderScopeDrawerBody();
  showToast("Cleared build scope shortlist");
};

window.copyScopeMarkdown = function () {
  const items = ALL_FEATURES.filter(f => AURELIA_STATE.shortlist.has(f.id));
  const list = items.length ? items : ALL_FEATURES;
  const md = `# AURELIA Jewelry Store Specification (${list.length} Features)\n\n` +
    list.map(f => `- [${f.code}] **${f.name}** (${f.cat}): ${f.desc}`).join("\n");
  navigator.clipboard?.writeText(md);
  showToast(`Copied ${list.length}-feature Markdown specification`);
};

window.downloadScopeSpec = function () {
  const items = ALL_FEATURES.filter(f => AURELIA_STATE.shortlist.has(f.id));
  const payload = {
    brand: "AURELIA Fine Jewelry",
    exportedAt: new Date().toISOString(),
    featureCount: (items.length ? items : ALL_FEATURES).length,
    features: items.length ? items : ALL_FEATURES
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "aurelia-blueprint-scope.json";
  a.click();
  URL.revokeObjectURL(a.href);
  showToast("Downloaded aurelia-blueprint-scope.json");
};

// Event Listeners & Initialization
document.getElementById("feature-search").addEventListener("input", renderExplorer);
document.getElementById("category-filter").addEventListener("change", renderExplorer);

document.getElementById("preview-modal").addEventListener("click", e => {
  if (e.target.id === "preview-modal") closeModal();
});
document.getElementById("scope-drawer").addEventListener("click", e => {
  if (e.target.id === "scope-drawer") closeScopeDrawer();
});

document.addEventListener("keydown", e => {
  const tag = document.activeElement?.tagName;
  const typing = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
  if (e.key === "Escape") {
    closeModal();
    closeScopeDrawer();
  } else if (!typing && AURELIA_STATE.activeModalId) {
    if (e.key === "ArrowRight") navigateModal(1);
    if (e.key === "ArrowLeft") navigateModal(-1);
  }
});

// Boot
renderSectionJumpRail();
syncHeaderState();
renderExplorer();
