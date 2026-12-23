    const PRODUCTS = [
      { id: 1, name: 'Gulbahar Pearl Necklace', category: 'Necklaces', type: 'Pearl', occasion: 'Wedding', price: 2499, oldPrice: 2999, discount: '17% Off', rating: 4.9, reviews: 128, isNew: true, isBestseller: true, fewLeft: false, img: 'assets/1.webp' },
      { id: 2, name: 'Rajwada Gold Jhumka', category: 'Earrings', type: 'Antique Gold', occasion: 'Festive', price: 1299, oldPrice: 1599, discount: '19% Off', rating: 4.8, reviews: 94, isNew: true, isBestseller: true, fewLeft: true, img: 'assets/2.webp' },
      { id: 3, name: 'Noor Rose Gold Ring', category: 'Rings', type: 'Rose Gold', occasion: 'Everyday', price: 899, oldPrice: 1149, discount: '22% Off', rating: 4.9, reviews: 62, isNew: true, isBestseller: false, fewLeft: false, img: 'assets/3.webp' },
      { id: 4, name: 'Apsara Kundan Choker', category: 'Necklaces', type: 'Kundan', occasion: 'Wedding', price: 3799, oldPrice: 4499, discount: '16% Off', rating: 5.0, reviews: 214, isNew: true, isBestseller: true, fewLeft: false, img: 'assets/4.webp' },
      { id: 5, name: 'Meera Pearl Drop Earrings', category: 'Earrings', type: 'Pearl', occasion: 'Gifting', price: 1149, oldPrice: 1449, discount: '21% Off', rating: 4.9, reviews: 182, isNew: false, isBestseller: true, fewLeft: false, img: 'assets/5.webp' },
      { id: 6, name: 'Sitara Bangle Set', category: 'Bangles', type: 'Antique Gold', occasion: 'Festive', price: 1899, oldPrice: 2299, discount: '17% Off', rating: 4.8, reviews: 146, isNew: false, isBestseller: true, fewLeft: true, img: 'assets/6.webp' },
      { id: 7, name: 'Kaveri Kundan Maang Tikka', category: 'Maang Tikka', type: 'Kundan', occasion: 'Wedding', price: 1499, oldPrice: 1799, discount: '17% Off', rating: 4.7, reviews: 58, isNew: true, isBestseller: false, fewLeft: true, img: 'assets/7.webp' },
      { id: 8, name: 'Pari Rose Pearl Bracelet', category: 'Bracelets', type: 'Rose Gold', occasion: 'Everyday', price: 999, oldPrice: 1299, discount: '23% Off', rating: 4.8, reviews: 73, isNew: false, isBestseller: false, fewLeft: false, img: 'assets/8.webp' },
      { id: 9, name: 'Sona Floral Hair Clip', category: 'Hair Accessories', type: 'Antique Gold', occasion: 'Festive', price: 999, oldPrice: 1299, discount: '23% Off', rating: 4.8, reviews: 73, isNew: false, isBestseller: false, fewLeft: false, img: 'assets/9.webp' }
    ];

    let activeCategory = 'All';
    let viewMode = 'grid';
    function renderProducts(list) {
      const grid = document.getElementById('product-grid');
      const empty = document.getElementById('empty-state');
      const countText = document.getElementById('product-count-text');

      countText.textContent = `${list.length} matching designs · Showing ${list.length ? page*6+1 : 0}–${Math.min(page*6+6,list.length)}`;
      paginate(list); list=list.slice(page*6,page*6+6);
      if (list.length === 0) {
        grid.innerHTML = '';
        empty.hidden = false;
        return;
      }
      empty.hidden = true;

      if (viewMode === 'grid') {
        grid.className = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch';
      } else {
        grid.className = 'grid grid-cols-1 gap-4';
      }

      grid.innerHTML = list.map(p => {
        const badgeHtml = p.fewLeft
          ? `<span data-design-text-token="label-sm" class="px-2.5 py-1 rounded-full bg-warning-container text-warning font-label text-label-sm">Only few left</span>`
          : `<span data-design-text-token="label-sm" class="px-2.5 py-1 rounded-full bg-light-surface-container text-light-primary border border-champagne-gold font-label text-label-sm">${p.discount}</span>`;

        if (viewMode === 'list') {
          return `
            <article data-component-id="card-action" data-component-type="card" data-component-variant="action" class="flex flex-col sm:flex-row bg-light-surface-container-lowest rounded-md border border-light-outline-variant/60 overflow-hidden hover:border-champagne-gold transition-colors duration-state-change">
              <div class="relative w-full sm:w-48 aspect-[3/4] sm:aspect-auto bg-light-surface-container-low shrink-0">
                <img src="${p.img}" alt="${p.name}" class="w-full h-full object-cover">
                <div class="absolute top-3 left-3">${badgeHtml}</div>
              </div>
              <div class="p-5 flex-1 flex flex-col justify-between gap-3">
                <div class="flex flex-col gap-1">
                  <div class="flex items-center justify-between gap-2">
                    <span class="font-label text-label-sm text-light-secondary uppercase tracking-wider">${p.category} · ${p.type}</span>
                    <span class="font-body text-body-sm text-light-on-surface-variant flex items-center gap-1 tabular-nums">
                      <span class="material-symbols-outlined text-[14px] text-light-secondary" style="font-variation-settings: 'FILL' 1;">star</span> ${p.rating} (${p.reviews})
                    </span>
                  </div>
                  <h3 class="font-title text-title-lg text-light-on-surface">${p.name}</h3>
                  <div class="flex items-baseline gap-2 tabular-nums pt-1">
                    <span class="font-title text-title-lg text-light-primary">₹${p.price.toLocaleString('en-IN')}</span>
                    <span class="font-body text-body-sm text-light-on-surface-variant line-through">₹${p.oldPrice.toLocaleString('en-IN')}</span>
                  </div>
                </div>
                <div class="flex flex-wrap items-center gap-2 pt-2">
                  <button type="button" onclick="addToBag('${p.name}')" class="px-5 py-2 rounded-sm bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container">Add to Bag</button>
                  <a href="#product/${p.id}" class="px-4 py-2 rounded-sm border border-champagne-gold text-light-primary font-label text-label-md hover:bg-light-surface-container">View Details</a>
                  <button type="button" onclick="openQuickView(${p.id})" class="px-4 py-2 rounded-sm border border-light-outline-variant text-light-on-surface font-label text-label-md hover:border-champagne-gold">Quick View</button>
                  <button type="button" onclick="toggleWishlist(this, '${p.name}')" aria-label="Add ${p.name} to wishlist" class="p-2 rounded-sm border border-light-outline-variant text-light-on-surface hover:text-light-primary">
                    <span class="material-symbols-outlined text-[18px]">favorite</span>
                  </button>
                </div>
              </div>
            </article>
          `;
        }

        return `
          <article data-component-id="card-action" data-component-type="card" data-component-variant="action" class="group h-full flex flex-col justify-between bg-light-surface-container-lowest rounded-md border border-light-outline-variant/60 overflow-hidden hover:border-champagne-gold transition-colors duration-state-change">
            <div class="relative aspect-[3/4] bg-light-surface-container-low overflow-hidden">
              <img src="${p.img}" alt="${p.name}" class="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-surface-enter">
              <div class="absolute top-3 left-3">${badgeHtml}</div>
              <div class="absolute top-3 right-3 flex flex-col gap-2">
                <button type="button" onclick="toggleWishlist(this, '${p.name}')" aria-label="Add ${p.name} to wishlist" class="w-9 h-9 rounded-full bg-light-surface-container-lowest/90 text-light-on-surface flex items-center justify-center hover:text-light-primary transition-colors duration-state-change">
                  <span class="material-symbols-outlined text-[18px]">favorite</span>
                </button>
                <button type="button" onclick="openQuickView(${p.id})" aria-label="Quick view ${p.name}" class="w-9 h-9 rounded-full bg-light-surface-container-lowest/90 text-light-on-surface flex items-center justify-center hover:text-light-primary transition-colors duration-state-change">
                  <span class="material-symbols-outlined text-[18px]">visibility</span>
                </button>
              </div>
            </div>
            <div class="p-4 flex flex-col gap-2 flex-1 justify-between">
              <div class="flex flex-col gap-1">
                <div class="flex items-center justify-between gap-2">
                  <span data-design-text-token="label-sm" class="font-label text-label-sm text-light-secondary uppercase tracking-wider">${p.category}</span>
                  <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-variant flex items-center gap-1 tabular-nums">
                    <span class="material-symbols-outlined text-[14px] text-light-secondary" style="font-variation-settings: 'FILL' 1;">star</span> ${p.rating} (${p.reviews})
                  </span>
                </div>
                <h3 data-design-text-token="title-md" class="font-title text-title-md text-light-on-surface">${p.name}</h3>
                <div class="flex items-baseline gap-2 tabular-nums pt-1">
                  <span data-design-text-token="title-md" class="font-title text-title-md text-light-primary">₹${p.price.toLocaleString('en-IN')}</span>
                  <span data-design-text-token="body-sm" class="font-body text-body-sm text-light-on-surface-variant line-through">₹${p.oldPrice.toLocaleString('en-IN')}</span>
                </div>
              </div>
              <footer class="pt-2 flex items-center gap-2">
                <button type="button" onclick="addToBag('${p.name}')" class="flex-1 py-2 px-3 rounded-sm bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors duration-state-change">
                  <span data-design-text-token="label-md">Add to Bag</span>
                </button>
                <a href="#product/${p.id}" class="py-2 px-3 rounded-sm border border-light-outline-variant text-light-on-surface font-label text-label-md hover:border-champagne-gold transition-colors duration-state-change">
                  <span>View</span>
                </a>
                <a href="#try-on" class="py-2 px-3 rounded-sm border border-champagne-gold text-light-primary font-label text-label-md hover:bg-light-surface-container transition-colors duration-state-change">
                  <span data-design-text-token="label-md">Try On</span>
                </a>
              </footer>
            </div>
          </article>
        `;
      }).join('');
    }

    function applyFilters() {
      const searchVal = (document.getElementById('inline-search')?.value || '').trim().toLowerCase();
      const priceVal = document.querySelector('input[name="price"]:checked')?.value || 'all';
      const selectedTypes = Array.from(document.querySelectorAll('.type-filter:checked')).map(el => el.value);
      const selectedOccasions = Array.from(document.querySelectorAll('.occasion-filter:checked')).map(el => el.value);
      const onlyNew = document.getElementById('filter-new')?.checked;
      const onlyBestseller = document.getElementById('filter-bestseller')?.checked;
      const onlyFewLeft = document.getElementById('filter-few-left')?.checked;
      const sortVal = document.getElementById('sort-select').value;

      let filtered = PRODUCTS.filter(p => {
        if (activeCategory !== 'All' && p.category !== activeCategory) return false;
        if (searchVal && !matches(p,searchVal)) return false;
        if (priceVal === 'under-1500' && p.price >= 1500) return false;
        if (priceVal === '1500-3000' && (p.price < 1500 || p.price > 3000)) return false;
        if (priceVal === 'above-3000' && p.price <= 3000) return false;
        if (selectedTypes.length && !selectedTypes.includes(p.type)) return false;
        if (selectedOccasions.length && !selectedOccasions.some(o=>occasions(p).includes(o))) return false;
        if (onlyNew && !p.isNew) return false;
        if (onlyBestseller && !p.isBestseller) return false;
        if (onlyFewLeft && !p.fewLeft) return false;
        return true;
      });

      if (sortVal === 'price-asc') filtered.sort((a, b) => a.price - b.price);
      else if (sortVal === 'price-desc') filtered.sort((a, b) => b.price - a.price);
      else if (sortVal === 'rating') filtered.sort((a, b) => b.rating - a.rating);
      else if (sortVal === 'newest') filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));

      page=0; renderProducts(filtered); sync();
    }

    function selectCategoryTab(cat, btn) {
      activeCategory = cat;
      document.querySelectorAll('.cat-tab').forEach(b => {
        b.classList.remove('bg-light-primary', 'text-light-on-primary');
        b.classList.add('bg-light-surface-container-lowest', 'border', 'border-light-outline-variant', 'text-light-on-surface');
      });
      if (btn) {
        btn.classList.add('bg-light-primary', 'text-light-on-primary');
        btn.classList.remove('bg-light-surface-container-lowest', 'border', 'border-light-outline-variant', 'text-light-on-surface');
      }
      applyFilters();
    }

    function resetAllFilters() {
      document.getElementById('sort-select').selectedIndex=0;
      activeCategory = 'All';
      const firstTab = document.querySelectorAll('.cat-tab')[0];
      selectCategoryTab('All', firstTab);
      document.querySelector('input[name="price"][value="all"]').checked = true;
      document.querySelectorAll('.type-filter, .occasion-filter').forEach(el => el.checked = false);
      document.getElementById('filter-new').checked = false;
      document.getElementById('filter-bestseller').checked = false;
      document.getElementById('filter-few-left').checked = false;
      if (document.getElementById('inline-search')) document.getElementById('inline-search').value = '';
      applyFilters();
    }

    function setViewMode(mode) {
      viewMode = mode;
      const gBtn = document.getElementById('btn-grid-view');
      const lBtn = document.getElementById('btn-list-view');
      if (mode === 'grid') {
        gBtn.classList.add('bg-light-primary', 'text-light-on-primary');
        lBtn.classList.remove('bg-light-primary', 'text-light-on-primary');
      } else {
        lBtn.classList.add('bg-light-primary', 'text-light-on-primary');
        gBtn.classList.remove('bg-light-primary', 'text-light-on-primary');
      }
      applyFilters();
    }
    function showToast(msg) {
      const toast = document.getElementById('toast');
      document.getElementById('toast-message').textContent = msg;
      toast.hidden = false;
      clearTimeout(window._toastTimer);
      window._toastTimer = setTimeout(() => { toast.hidden = true; }, 2800);
    }

    function setLanguage(lang) {
      const headlines = {
        en: 'Jewellery That Completes Your Story',
        hi: 'आभूषण जो आपकी कहानी को पूरा करे',
        mr: 'तुमच्या सौंदर्याला पूर्ण करणारा साज'
      };
      const subcopy = {
        en: 'Discover timeless fashion jewellery crafted for every celebration.',
        hi: 'हर उत्सव के लिए तराशे गए कालातीत फैशन आभूषण खोजें।',
        mr: 'प्रत्येक सणासुदीसाठी खास घडवलेले पारंपारिक आणि आधुनिक दागिने.'
      };
      document.getElementById('hero-headline').textContent = headlines[lang];
      document.getElementById('hero-subcopy').textContent = subcopy[lang];
      document.querySelectorAll('.lang-btn').forEach(b => {
        if (b.dataset.lang === lang) {
          b.classList.add('bg-light-on-primary', 'text-light-primary');
        } else {
          b.classList.remove('bg-light-on-primary', 'text-light-primary');
        }
      });
      translate(lang);
    }
