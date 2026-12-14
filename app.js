/**
 * AURELIA Digital Blueprint — Explorer Rendering, Navigation & Scope Planner
 */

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
    return `
      <button onclick="selectCategoryPill('${pill.key}')" class="shrink-0 px-3.5 py-1.5 rounded-full font-label-sm text-[11px] border transition-colors ${isActive ? "bg-on-surface text-surface border-on-surface" : "bg-surface border-outline-variant text-on-surface-variant hover:border-primary-container"}">
        ${pill.label} <span class="opacity-70 ml-1">${count}</span>
      </button>`;
  }).join("");
}

function renderSectionJumpRail() {
  const rail = document.getElementById("section-jump-rail");
  if (!rail) return;
  const label = `<span class="font-label-sm text-[10px] text-outline shrink-0 mr-1">JUMP TO:</span>`;
  rail.innerHTML = label + SECTIONS.map(s => `
    <a href="#${s.id}" class="shrink-0 px-2.5 py-1 rounded bg-surface border border-outline-variant font-label-sm text-[10px] text-on-surface-variant hover:border-primary hover:text-primary transition-colors">
      ${s.shortLabel}
    </a>
  `).join("");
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
    ? `<span class="material-symbols-outlined material-symbols-filled text-[16px] text-primary">bookmark_added</span><span>Shortlisted</span>`
    : `<span class="material-symbols-outlined text-[16px]">bookmark_add</span><span>Add to Scope</span>`;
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

    const sectionEl = document.createElement("section");
    sectionEl.id = section.id;
    sectionEl.className = "space-y-space-md scroll-mt-24";

    sectionEl.innerHTML = `
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-outline-variant">
        <div class="flex items-center gap-2.5">
          <h2 class="font-label-md text-label-md text-on-surface tracking-widest">${section.title}</h2>
        </div>
        <span class="font-label-sm text-label-sm text-outline">${matchedFeatures.length} ${matchedFeatures.length === 1 ? "feature" : "features"}</span>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
        ${matchedFeatures.map(f => {
          const isSaved = AURELIA_STATE.shortlist.has(f.id);
          return `
            <article onclick="openPreviewById('${f.id}')" class="group cursor-pointer bg-surface border border-outline-variant rounded-lg p-space-md flex flex-col justify-between card-hover">
              <div>
                <div class="flex items-center justify-between gap-2 mb-3">
                  <div class="flex items-center gap-1.5 min-w-0">
                    <span class="px-2 py-0.5 bg-surface-container-low border border-outline-variant rounded font-label-sm text-[10px] text-primary truncate">${f.cat}</span>
                    ${f.isNew ? `<span class="px-1.5 py-0.5 bg-primary-fixed text-on-primary-fixed rounded font-label-sm text-[9px] font-bold">NEW</span>` : ""}
                  </div>
                  <div class="flex items-center gap-1.5 shrink-0">
                    <span class="font-label-sm text-[10px] text-outline">${f.code}</span>
                    <button onclick="toggleFeatureScope('${f.id}', event)" title="${isSaved ? "Remove from Build Scope" : "Add to Build Scope"}" class="p-1 rounded hover:bg-surface-container transition-colors ${isSaved ? "text-primary" : "text-outline hover:text-on-surface"}">
                      <span class="material-symbols-outlined text-[18px] ${isSaved ? "material-symbols-filled" : ""}">${isSaved ? "bookmark_added" : "bookmark_add"}</span>
                    </button>
                  </div>
                </div>
                <h3 class="font-headline-sm text-[20px] leading-[28px] text-on-surface mb-2 group-hover:text-primary transition-colors">${f.name}</h3>
                <p class="font-body-sm text-body-sm text-on-surface-variant mb-space-md">${f.desc}</p>
              </div>
              <div class="pt-3 border-t border-outline-variant/60 flex items-center justify-between">
                <span class="font-label-md text-label-md text-on-surface group-hover:text-primary transition-colors">View live preview →</span>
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

  document.getElementById("modal-category-badge").textContent = feature.cat;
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
