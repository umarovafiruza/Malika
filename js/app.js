/**
 * Asosiy Ilova Skripti (Main App Script)
 * Header navigatsiya, jonli qidiruv, modal va umumiy UI harakatlari
 */

// Mahsulot kartochkasi generatsiyasi (Bosh sahifa va Katalog uchun yagona shablon)
function renderProductCard(product) {
  const badgeHTML = product.badge 
    ? `<span class="product-badge">${product.badge}</span>` 
    : '';

  return `
    <article class="product-card" data-id="${product.id}">
      <div class="product-card-image-wrap">
        ${badgeHTML}
        <a href="product.html?id=${product.id}" class="product-card-link" aria-label="${product.name}">
          <img src="${product.image}" alt="${product.name}" class="product-card-image" loading="lazy" />
        </a>
        <button type="button" class="quick-add-btn" onclick="handleQuickAdd(${product.id})" aria-label="Savatchaga qo'shish" title="Savatchaga qo'shish">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
        </button>
      </div>
      <div class="product-card-content">
        <div class="product-card-meta">
          <span>${product.categoryName}</span>
          ${product.size ? `<span class="meta-dot">•</span><span>${product.size}</span>` : ''}
        </div>
        <h3 class="product-card-title">
          <a href="product.html?id=${product.id}">${product.name}</a>
        </h3>
        <div class="product-card-bottom">
          <span class="product-card-price">${window.DB.formatPrice(product.price)}</span>
          <button type="button" class="btn-card-action" onclick="handleQuickAdd(${product.id})">
            Savatchaga
          </button>
        </div>
      </div>
    </article>
  `;
}

// Tezkor savatchaga qo'shish
function handleQuickAdd(productId) {
  const product = window.DB.getProductById(productId);
  if (product && window.Cart) {
    window.Cart.addItem(product, 1);
  }
}

// Checkout Modal Boshqaruvi
const CheckoutModal = {
  open() {
    const modal = document.getElementById('checkoutModal');
    const backdrop = document.getElementById('checkoutBackdrop');
    const items = window.Cart.getItems();

    if (items.length === 0) {
      window.Cart.showToast("Savatchangiz bo'sh. Iltimos, avval mahsulot tanlang.");
      return;
    }

    if (window.Cart) {
      window.Cart.closeDrawer();
    }

    if (modal && backdrop) {
      modal.classList.add('active');
      backdrop.classList.add('active');
      document.body.style.overflow = 'hidden';

      // Buyurtma yakuniy summasini ko'rsatish
      const totalAmountEl = document.getElementById('checkoutSummaryTotal');
      const totalItemsCountEl = document.getElementById('checkoutSummaryCount');
      if (totalAmountEl) {
        totalAmountEl.textContent = window.DB.formatPrice(window.Cart.getTotalPrice());
      }
      if (totalItemsCountEl) {
        totalItemsCountEl.textContent = `${window.Cart.getTotalCount()} ta mahsulot`;
      }
    }
  },

  close() {
    const modal = document.getElementById('checkoutModal');
    const backdrop = document.getElementById('checkoutBackdrop');
    if (modal && backdrop) {
      modal.classList.remove('active');
      backdrop.classList.remove('active');
      document.body.style.overflow = '';
    }
  },

  // Telefon raqamini avtomatik formatlash (+998 XX XXX XX XX)
  setupPhoneMask(input) {
    if (!input) return;
    
    // Boshlang'ich qiymat
    if (!input.value) {
      input.value = '+998 ';
    }

    input.addEventListener('focus', () => {
      if (!input.value || input.value.trim() === '') {
        input.value = '+998 ';
      }
    });

    input.addEventListener('input', (e) => {
      let val = input.value.replace(/\D/g, ''); // faqat raqamlar
      if (!val.startsWith('998')) {
        val = '998' + val;
      }
      val = val.substring(0, 12); // maksimum 12 ta raqam (998 + 9 xonali)

      let formatted = '+998';
      if (val.length > 3) {
        formatted += ' ' + val.substring(3, 5);
      }
      if (val.length > 5) {
        formatted += ' ' + val.substring(5, 8);
      }
      if (val.length > 8) {
        formatted += ' ' + val.substring(8, 10);
      }
      if (val.length > 10) {
        formatted += ' ' + val.substring(10, 12);
      }
      input.value = formatted;
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Backspace' && input.value.length <= 5) {
        e.preventDefault();
      }
    });
  },

  // Formani yuborish
  async handleFormSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const submitBtn = form.querySelector('button[type="submit"]');

    const nameInput = form.querySelector('#customerName');
    const phoneInput = form.querySelector('#customerPhone');
    const addressInput = form.querySelector('#customerAddress');
    const noteInput = form.querySelector('#customerNote');

    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const address = addressInput.value.trim();
    const note = noteInput ? noteInput.value.trim() : '';

    // Validatsiya
    if (!name) {
      alert("Iltimos, ismingizni kiriting.");
      nameInput.focus();
      return;
    }

    // Telefon to'liq kiritilganini tekshirish (+998 XX XXX XX XX => uzunligi kamida 17 belgi)
    const rawDigits = phone.replace(/\D/g, '');
    if (rawDigits.length < 12) {
      alert("Iltimos, telefon raqamingizni to'liq kiriting: +998 (XX) XXX-XX-XX");
      phoneInput.focus();
      return;
    }

    if (!address) {
      alert("Iltimos, yetkazib berish manzilini kiriting.");
      addressInput.focus();
      return;
    }

    const items = window.Cart.getItems();
    const totalPrice = window.Cart.getTotalPrice();

    if (items.length === 0) {
      alert("Savatchangiz bo'sh!");
      return;
    }

    // Tugmani yuklanish holatiga o'tkazish
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span>Yuborilmoqda...</span>`;

    try {
      const order = await window.TelegramService.submitOrder(
        { name, phone, address, note },
        items,
        totalPrice
      );

      // Savatchani tozalash
      window.Cart.clearCart();

      // Muvaffaqiyat oynasini ochish
      this.showSuccessView(order);
      form.reset();
      if (phoneInput) phoneInput.value = '+998 ';
    } catch (err) {
      console.error("Buyurtma berishda xatolik:", err);
      alert("Xatolik yuz berdi. Iltimos qaytadan urinib ko'ring.");
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnText;
    }
  },

  showSuccessView(order) {
    const modalContent = document.querySelector('#checkoutModal .modal-body');
    if (!modalContent) return;

    modalContent.innerHTML = `
      <div class="order-success-view">
        <div class="success-icon-wrap">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#34C759" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22 4 12 14.01 9 11.01"></polyline>
          </svg>
        </div>
        <h3 class="success-title">Buyurtmangiz qabul qilindi!</h3>
        <p class="success-order-number">Buyurtma raqami: <strong>#${order.orderNumber}</strong></p>
        <p class="success-desc">
          Tez orada operatorimiz siz bilan bog'lanib, buyurtma tafsilotlarini tasdiqlaydi.
        </p>
        <div class="success-actions">
          <button class="btn btn-primary" onclick="window.location.reload()">
            Xaridni davom ettirish
          </button>
        </div>
      </div>
    `;
  }
};

window.CheckoutModal = CheckoutModal;

// Header va jonli qidiruv boshqaruvi
document.addEventListener('DOMContentLoaded', () => {
  // 1. Header scroll effekti
  const siteHeader = document.querySelector('.site-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      siteHeader?.classList.add('scrolled');
    } else {
      siteHeader?.classList.remove('scrolled');
    }
  });

  // 2. Mobil navigatsiya menyusi va orqa fon
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const mobileNavMenu = document.getElementById('mobileNavMenu');
  
  if (mobileMenuToggle && mobileNavMenu) {
    // Mobil menyu uchun orqa fon overlay yaratish (agar mavjud bo'lmasa)
    let mobileBackdrop = document.getElementById('mobileNavBackdrop');
    if (!mobileBackdrop) {
      mobileBackdrop = document.createElement('div');
      mobileBackdrop.id = 'mobileNavBackdrop';
      mobileBackdrop.className = 'mobile-backdrop';
      document.body.appendChild(mobileBackdrop);
    }

    const openMobileMenu = () => {
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      mobileNavMenu.classList.add('active');
      mobileMenuToggle.classList.add('active');
      mobileBackdrop.classList.add('active');
      if (scrollbarWidth > 0) {
        document.body.style.paddingRight = `${scrollbarWidth}px`;
      }
      document.body.style.overflow = 'hidden';
    };

    const closeMobileMenu = () => {
      mobileNavMenu.classList.remove('active');
      mobileMenuToggle.classList.remove('active');
      mobileBackdrop.classList.remove('active');
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
    };

    mobileMenuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      if (mobileNavMenu.classList.contains('active')) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });

    // Orqa fonga bosilganda menyuni yopish
    mobileBackdrop.addEventListener('click', closeMobileMenu);

    // Menyudagi har qanday havolaga bosilganda menyuni yopish
    mobileNavMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMobileMenu);
    });

    // Escape bosilganda menyuni yopish
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileNavMenu.classList.contains('active')) {
        closeMobileMenu();
      }
    });
  }

  // 3. Jonli qidiruv overlay
  const searchToggleBtn = document.getElementById('searchToggleBtn');
  const searchOverlay = document.getElementById('searchOverlay');
  const searchCloseBtn = document.getElementById('searchCloseBtn');
  const searchInput = document.getElementById('globalSearchInput');
  const searchResultsContainer = document.getElementById('searchResultsContainer');

  if (searchToggleBtn && searchOverlay) {
    searchToggleBtn.addEventListener('click', () => {
      searchOverlay.classList.add('active');
      setTimeout(() => searchInput?.focus(), 100);
    });

    searchCloseBtn?.addEventListener('click', () => {
      searchOverlay.classList.remove('active');
      if (searchInput) searchInput.value = '';
      if (searchResultsContainer) searchResultsContainer.innerHTML = '';
    });

    // Jonli qidiruv mantiqi
    searchInput?.addEventListener('input', (e) => {
      const query = e.target.value.trim().toLowerCase();
      if (!searchResultsContainer) return;

      if (query.length < 2) {
        searchResultsContainer.innerHTML = '<p class="search-hint">Kamida 2 ta belgi kiriting...</p>';
        return;
      }

      const products = window.DB.getProducts();
      const filtered = products.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.categoryName.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query)
      );

      if (filtered.length === 0) {
        searchResultsContainer.innerHTML = '<p class="search-hint">Hech qanday mahsulot topilmadi.</p>';
        return;
      }

      searchResultsContainer.innerHTML = `
        <div class="search-results-list">
          ${filtered.map(p => `
            <a href="product.html?id=${p.id}" class="search-result-item">
              <img src="${p.image}" alt="${p.name}" class="search-item-img" />
              <div class="search-item-details">
                <span class="search-item-title">${p.name}</span>
                <span class="search-item-meta">${p.categoryName} • ${p.size || ''}</span>
              </div>
              <span class="search-item-price">${window.DB.formatPrice(p.price)}</span>
            </a>
          `).join('')}
        </div>
      `;
    });
  }

  // 4. Checkout form va telefon maskasini tayyorlash
  const phoneInput = document.getElementById('customerPhone');
  if (phoneInput) {
    CheckoutModal.setupPhoneMask(phoneInput);
  }

  const checkoutForm = document.getElementById('checkoutForm');
  if (checkoutForm) {
    checkoutForm.addEventListener('submit', (e) => CheckoutModal.handleFormSubmit(e));
  }

  const checkoutCloseBtn = document.getElementById('checkoutCloseBtn');
  if (checkoutCloseBtn) {
    checkoutCloseBtn.addEventListener('click', () => CheckoutModal.close());
  }

  const checkoutBackdrop = document.getElementById('checkoutBackdrop');
  if (checkoutBackdrop) {
    checkoutBackdrop.addEventListener('click', () => CheckoutModal.close());
  }

  // 5. Scroll Reveal animatsiyalari va dinamik elementlarni kuzatish
  const revealSelector = [
    '.section-header',
    '.category-card',
    '.product-card',
    '.trust-item',
    '.catalog-controls',
    '.footer-grid > div'
  ].join(', ');

  let revealObserver = null;
  if ('IntersectionObserver' in window) {
    revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.08,
      rootMargin: '0px 0px -24px 0px'
    });
  }

  function observeRevealElements(root = document) {
    const targets = root.querySelectorAll(revealSelector);
    targets.forEach((el, idx) => {
      if (el.hasAttribute('data-reveal')) return;
      el.setAttribute('data-reveal', '');
      const stagger = (idx % 4) * 70;
      el.style.setProperty('--reveal-delay', `${stagger}ms`);

      if (revealObserver) {
        revealObserver.observe(el);
      } else {
        el.classList.add('is-visible');
      }
    });
  }

  window.observeRevealElements = observeRevealElements;
  observeRevealElements();

  // Dinamik yuklanadigan mahsulotlar to'ri uchun MutationObserver
  ['bestSellersGrid', 'catalogGrid', 'relatedProductsGrid'].forEach(gridId => {
    const gridEl = document.getElementById(gridId);
    if (gridEl && 'MutationObserver' in window) {
      const mo = new MutationObserver(() => observeRevealElements(gridEl));
      mo.observe(gridEl, { childList: true });
    }
  });

  // 6. Savatcha yangilanganda badge pop animatsiyasi
  window.addEventListener('cart:updated', () => {
    document.querySelectorAll('.cart-badge').forEach(badge => {
      badge.classList.remove('pop');
      void badge.offsetWidth; // qayta ishga tushirish uchun reflow
      badge.classList.add('pop');
    });
  });
});
