/**
 * Savatcha Tizimi (Cart System)
 * Slide-over drawer boshqaruvi va LocalStorage integratsiyasi
 * Falsafa: Qulay, tezkor va xaridni osonlashtiruvchi tajriba
 */

const Cart = {
  // Savatchadagi mahsulotlarni olish
  getItems() {
    try {
      const data = localStorage.getItem('malika_cosmetics_cart');
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error("Savatchani o'qishda xatolik:", e);
      return [];
    }
  },

  // Savatchani saqlash va voqeani (event) chaqirish
  saveItems(items) {
    localStorage.setItem('malika_cosmetics_cart', JSON.stringify(items));
    window.dispatchEvent(new CustomEvent('cart:updated', { detail: { items } }));
  },

  // Mahsulot qo'shish
  addItem(product, quantity = 1) {
    if (!product || !product.id) return;
    const items = this.getItems();
    const existingIndex = items.findIndex(item => item.id === product.id);

    if (existingIndex > -1) {
      items[existingIndex].quantity += quantity;
    } else {
      items.push({
        id: product.id,
        name: product.name,
        price: product.price,
        size: product.size || '',
        categoryName: product.categoryName || '',
        image: product.image,
        quantity: quantity
      });
    }

    this.saveItems(items);
    this.showToast(`"${product.name}" savatchaga qo'shildi`);
    this.openDrawer();
  },

  // Mahsulot sonini yangilash
  updateQuantity(productId, delta) {
    let items = this.getItems();
    const itemIndex = items.findIndex(item => item.id === Number(productId));

    if (itemIndex > -1) {
      items[itemIndex].quantity += delta;
      if (items[itemIndex].quantity <= 0) {
        items.splice(itemIndex, 1);
      }
      this.saveItems(items);
    }
  },

  // Mahsulotni savatchadan butunlay o'chirish
  removeItem(productId) {
    let items = this.getItems();
    items = items.filter(item => item.id !== Number(productId));
    this.saveItems(items);
  },

  // Savatchani tozalash (buyurtma muvaffaqiyatli topshirilganda)
  clearCart() {
    this.saveItems([]);
  },

  // Jami mahsulotlar soni
  getTotalCount() {
    const items = this.getItems();
    return items.reduce((sum, item) => sum + item.quantity, 0);
  },

  // Jami to'lov summasi
  getTotalPrice() {
    const items = this.getItems();
    return items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  },

  // Slide-over oynani ochish
  openDrawer() {
    const drawer = document.getElementById('cartDrawer');
    const backdrop = document.getElementById('cartBackdrop');
    if (drawer && backdrop) {
      drawer.classList.add('active');
      backdrop.classList.add('active');
      document.body.style.overflow = 'hidden'; // orqa fon aylanmasligi uchun
      this.renderDrawer();
    }
  },

  // Slide-over oynani yopish
  closeDrawer() {
    const drawer = document.getElementById('cartDrawer');
    const backdrop = document.getElementById('cartBackdrop');
    if (drawer && backdrop) {
      drawer.classList.remove('active');
      backdrop.classList.remove('active');
      document.body.style.overflow = '';
    }
  },

  // Drawer ichidagi mahsulotlarni HTML ga chiqarish
  renderDrawer() {
    const container = document.getElementById('cartItemsList');
    const totalEl = document.getElementById('cartDrawerTotal');
    const checkoutBtn = document.getElementById('cartCheckoutBtn');
    if (!container) return;

    const items = this.getItems();
    const total = this.getTotalPrice();

    if (totalEl) {
      totalEl.textContent = window.DB ? window.DB.formatPrice(total) : `${total.toLocaleString()} so'm`;
    }

    if (checkoutBtn) {
      checkoutBtn.disabled = items.length === 0;
    }

    if (items.length === 0) {
      container.innerHTML = `
        <div class="cart-empty-state">
          <div class="cart-empty-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
          </div>
          <p class="empty-title">Savatchangiz bo'sh</p>
          <p class="empty-subtitle">O'zingizga yoqqan go'zallik vositalarini tanlang va savatchaga qo'shing.</p>
          <button class="btn btn-outline" onclick="Cart.closeDrawer(); window.location.href='catalog.html';">
            Katalogni ko'rish
          </button>
        </div>
      `;
      return;
    }

    container.innerHTML = items.map(item => `
      <div class="cart-item" data-id="${item.id}">
        <img src="${item.image}" alt="${item.name}" class="cart-item-image" loading="lazy" />
        <div class="cart-item-info">
          <div class="cart-item-top">
            <h4 class="cart-item-title">${item.name}</h4>
            <button class="cart-item-remove" onclick="Cart.removeItem(${item.id})" title="O'chirish" aria-label="O'chirish">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
          <span class="cart-item-meta">${item.categoryName ? item.categoryName + ' • ' : ''}${item.size || ''}</span>
          <div class="cart-item-bottom">
            <div class="quantity-controller">
              <button type="button" class="qty-btn" onclick="Cart.updateQuantity(${item.id}, -1)" aria-label="Kamaytirish">−</button>
              <span class="qty-number">${item.quantity}</span>
              <button type="button" class="qty-btn" onclick="Cart.updateQuantity(${item.id}, 1)" aria-label="Ko'paytirish">+</button>
            </div>
            <div class="cart-item-price">
              ${window.DB ? window.DB.formatPrice(item.price * item.quantity) : `${(item.price * item.quantity).toLocaleString()} so'm`}
            </div>
          </div>
        </div>
      </div>
    `).join('');
  },

  // Headerdagi savatcha raqami indikatorini yangilash
  updateBadge() {
    const badges = document.querySelectorAll('.cart-badge');
    const count = this.getTotalCount();
    badges.forEach(badge => {
      badge.textContent = count;
      if (count > 0) {
        badge.classList.remove('hidden');
      } else {
        badge.classList.add('hidden');
      }
    });
  },

  // Ekranning pastida kichik xabar (Toast) chiqarish
  showToast(message) {
    let toast = document.getElementById('appToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'appToast';
      toast.className = 'app-toast';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(this._toastTimeout);
    this._toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, 2800);
  },

  // Tizimni initsializatsiya qilish
  init() {
    this.updateBadge();
    this.renderDrawer();

    // Savatcha o'zgarganda avtomatik yangilanish
    window.addEventListener('cart:updated', () => {
      this.updateBadge();
      this.renderDrawer();
    });

    // Savatcha tugmalari tinglovchilari
    document.querySelectorAll('[data-action="open-cart"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        this.openDrawer();
      });
    });

    const backdrop = document.getElementById('cartBackdrop');
    if (backdrop) {
      backdrop.addEventListener('click', () => this.closeDrawer());
    }

    const closeBtn = document.getElementById('cartCloseBtn');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => this.closeDrawer());
    }

    // Escape tugmasi bosilganda yopish
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.closeDrawer();
        if (window.CheckoutModal) window.CheckoutModal.close();
      }
    });
  }
};

// Global doiraga chiqarish
window.Cart = Cart;

// DOM tayyor bo'lganda ishga tushirish
document.addEventListener('DOMContentLoaded', () => {
  Cart.init();
});
