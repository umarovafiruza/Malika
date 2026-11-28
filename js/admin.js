/**
 * Admin Panel Mantiqi (Admin Script)
 * Mahsulotlar boshqaruvi (CRUD), Buyurtmalar jurnali va Telegram sozlamalari
 * Hujjat: project-context.md, V1Plan.md
 */

const ADMIN_PASSWORD_HASH = '7773333333'; // V1 oddiy kirish paroli

const AdminApp = {
  activeTab: 'orders', // 'orders' | 'products' | 'settings'

  // Admin sessiyasini tekshirish
  checkAuth() {
    const isAuth = sessionStorage.getItem('malika_admin_auth') === 'true';
    const authOverlay = document.getElementById('adminAuthOverlay');
    const adminMain = document.getElementById('adminMainDashboard');

    if (isAuth) {
      if (authOverlay) authOverlay.style.display = 'none';
      if (adminMain) adminMain.style.display = 'block';
      this.initDashboard();
    } else {
      if (authOverlay) authOverlay.style.display = 'flex';
      if (adminMain) adminMain.style.display = 'none';
    }
  },

  // Parol bilan kirish
  login(password) {
    if (password === ADMIN_PASSWORD_HASH) {
      sessionStorage.setItem('malika_admin_auth', 'true');
      this.checkAuth();
      return true;
    } else {
      alert("Parol noto'g'ri! Iltimos qaytadan tekshirib ko'ring.");
      return false;
    }
  },

  logout() {
    sessionStorage.removeItem('malika_admin_auth');
    window.location.reload();
  },

  initDashboard() {
    this.renderTabs();
    this.renderOrders();
    this.renderProducts();
    this.renderSettings();

    // Event listenerlar
    window.addEventListener('orders:updated', () => this.renderOrders());
  },

  // Bo'limlarni almashtirish
  switchTab(tabName) {
    this.activeTab = tabName;
    document.querySelectorAll('.admin-nav-item').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
    document.querySelectorAll('.admin-tab-content').forEach(view => {
      view.classList.toggle('active', view.id === `tab-${tabName}`);
    });
  },

  renderTabs() {
    document.querySelectorAll('.admin-nav-item').forEach(btn => {
      btn.addEventListener('click', () => {
        this.switchTab(btn.dataset.tab);
      });
    });
  },

  /* ==========================================================================
     1. BUYURTMALAR RO'YXATI
     ========================================================================== */
  renderOrders() {
    const tbody = document.getElementById('ordersTableBody');
    const ordersCountEl = document.getElementById('adminOrdersCount');
    if (!tbody || !window.TelegramService) return;

    const orders = window.TelegramService.getStoredOrders();
    if (ordersCountEl) ordersCountEl.textContent = orders.length;

    if (orders.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="7" class="text-center" style="padding: 2.5rem; color: var(--text-secondary);">
            Hozircha buyurtmalar kelib tushmagan.
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = orders.map(order => {
      const itemsSummary = order.items.map(it => 
        `<div>${it.name} (${it.quantity} x ${window.DB.formatPrice(it.price)})</div>`
      ).join('');

      const statusBadges = {
        'Yangi': 'status-new',
        'Tasdiqlandi': 'status-confirmed',
        'Yetkazildi': 'status-delivered',
        'Bekor qilindi': 'status-cancelled'
      };

      return `
        <tr>
          <td><strong>#${order.orderNumber}</strong></td>
          <td>
            <div style="font-weight: 600;">${order.customer.name}</div>
            <div style="font-size: 0.8125rem; color: var(--text-secondary);">${order.date}</div>
          </td>
          <td>
            <a href="tel:${order.customer.phone}" style="color: var(--accent-dark); font-weight: 500;">
              ${order.customer.phone}
            </a>
            <div style="font-size: 0.8125rem; color: var(--text-secondary); max-width: 220px;">
              ${order.customer.address}
              ${order.customer.note ? `<br><em>Izoh: ${order.customer.note}</em>` : ''}
            </div>
          </td>
          <td style="font-size: 0.875rem;">${itemsSummary}</td>
          <td style="font-weight: 700; white-space: nowrap;">${window.DB.formatPrice(order.totalAmount)}</td>
          <td>
            <select class="admin-status-select ${statusBadges[order.status] || ''}" onchange="AdminApp.changeOrderStatus(${order.id}, this.value)">
              <option value="Yangi" ${order.status === 'Yangi' ? 'selected' : ''}>Yangi</option>
              <option value="Tasdiqlandi" ${order.status === 'Tasdiqlandi' ? 'selected' : ''}>Tasdiqlandi</option>
              <option value="Yetkazildi" ${order.status === 'Yetkazildi' ? 'selected' : ''}>Yetkazildi</option>
              <option value="Bekor qilindi" ${order.status === 'Bekor qilindi' ? 'selected' : ''}>Bekor qilindi</option>
            </select>
          </td>
          <td>
            <button class="btn-table-action" onclick="AdminApp.deleteOrder(${order.id})" title="Buyurtmani o'chirish">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
              </svg>
            </button>
          </td>
        </tr>
      `;
    }).join('');
  },

  changeOrderStatus(orderId, newStatus) {
    const orders = window.TelegramService.getStoredOrders();
    const order = orders.find(o => o.id === orderId);
    if (order) {
      order.status = newStatus;
      window.TelegramService.updateOrder(order);
    }
  },

  deleteOrder(orderId) {
    if (!confirm("Haqiqatan ham ushbu buyurtmani o'chirmoqchimisiz?")) return;
    let orders = window.TelegramService.getStoredOrders();
    orders = orders.filter(o => o.id !== orderId);
    localStorage.setItem('malika_cosmetics_orders', JSON.stringify(orders));
    this.renderOrders();
  },

  /* ==========================================================================
     2. MAHSULOTLAR CRUD BOSHQARUVI
     ========================================================================== */
  renderProducts() {
    const tbody = document.getElementById('productsTableBody');
    const productsCountEl = document.getElementById('adminProductsCount');
    if (!tbody || !window.DB) return;

    const products = window.DB.getProducts();
    if (productsCountEl) productsCountEl.textContent = products.length;

    tbody.innerHTML = products.map(prod => `
      <tr>
        <td style="width: 60px;">
          <img src="${prod.image}" alt="${prod.name}" class="admin-prod-thumb" />
        </td>
        <td>
          <div style="font-weight: 600;">${prod.name}</div>
          <div style="font-size: 0.75rem; color: var(--text-secondary);">${prod.categoryName} • ${prod.size || ''}</div>
        </td>
        <td style="font-weight: 600;">${window.DB.formatPrice(prod.price)}</td>
        <td>
          <span class="badge ${prod.isBestSeller ? 'badge-primary' : 'badge-light'}">
            ${prod.isBestSeller ? 'Best Seller' : 'Oddiy'}
          </span>
        </td>
        <td>
          <div style="display: flex; gap: 0.5rem;">
            <button class="btn-table-action" onclick="AdminApp.openProductModal(${prod.id})" title="Tahrirlash">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
              </svg>
            </button>
            <button class="btn-table-action" onclick="AdminApp.deleteProduct(${prod.id})" title="O'chirish">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
        </td>
      </tr>
    `).join('');
  },

  openProductModal(productId = null) {
    const modal = document.getElementById('productFormModal');
    const titleEl = document.getElementById('productModalTitle');
    const form = document.getElementById('productAdminForm');
    if (!modal || !form) return;

    form.reset();
    document.getElementById('editProductId').value = '';

    if (productId) {
      const prod = window.DB.getProductById(productId);
      if (prod) {
        titleEl.textContent = "Mahsulotni tahrirlash";
        document.getElementById('editProductId').value = prod.id;
        document.getElementById('prodName').value = prod.name;
        document.getElementById('prodCategory').value = prod.category;
        document.getElementById('prodPrice').value = AdminApp.formatPriceWithDots(prod.price);
        document.getElementById('prodSize').value = prod.size || '';
        document.getElementById('prodSkinType').value = prod.skinType || '';
        document.getElementById('prodBadge').value = prod.badge || '';
        document.getElementById('prodIsBestSeller').checked = Boolean(prod.isBestSeller);
        document.getElementById('prodDescription').value = prod.description || '';
        document.getElementById('prodIngredients').value = prod.ingredients || '';
        document.getElementById('prodHowToUse').value = prod.howToUse || '';

        // Mavjud rasmni oldindan ko'rish va yuklash
        const existingImg = prod.image || '';
        document.getElementById('prodImage').value = existingImg;
        if (existingImg) {
          const isBase64 = existingImg.startsWith('data:');
          AdminApp.showImagePreview(
            existingImg, 
            prod.name, 
            isBase64 ? 'Qurilmadan yuklangan' : 'Internet havolasi'
          );
          if (isBase64) {
            AdminApp.switchImageSource('file');
          } else {
            AdminApp.switchImageSource('url');
            const urlInput = document.getElementById('prodImageUrlInput');
            if (urlInput) urlInput.value = existingImg;
          }
        } else {
          AdminApp.clearSelectedImage();
        }
      }
    } else {
      titleEl.textContent = "Yangi mahsulot qo'shish";
      AdminApp.clearSelectedImage();
      AdminApp.switchImageSource('file');
    }

    modal.classList.add('active');
    document.getElementById('productModalBackdrop')?.classList.add('active');
    document.body.style.overflow = 'hidden';
  },

  /* --------------------------------------------------------------------------
     Rasm Yuklash Mantiqi (Qurilmadan fayl yuklash, siqish va URL)
     -------------------------------------------------------------------------- */
  currentImageSource: 'file',

  switchImageSource(mode) {
    this.currentImageSource = mode;
    const tabDevice = document.getElementById('tabUploadDevice');
    const tabUrl = document.getElementById('tabUploadUrl');
    const sourceFileBox = document.getElementById('sourceFileBox');
    const sourceUrlBox = document.getElementById('sourceUrlBox');

    if (mode === 'file') {
      tabDevice?.classList.add('active');
      tabUrl?.classList.remove('active');
      if (sourceFileBox) sourceFileBox.style.display = 'block';
      if (sourceUrlBox) sourceUrlBox.style.display = 'none';
    } else {
      tabUrl?.classList.add('active');
      tabDevice?.classList.remove('active');
      if (sourceFileBox) sourceFileBox.style.display = 'none';
      if (sourceUrlBox) sourceUrlBox.style.display = 'block';
    }
  },

  triggerDeviceUpload() {
    this.switchImageSource('file');
    const fileInput = document.getElementById('prodFileInput');
    if (fileInput) {
      fileInput.click();
    }
  },

  async handleFileUpload(file) {
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert("Iltimos, faqat rasm faylini tanlang (PNG, JPG, WebP).");
      return;
    }

    try {
      // 1. Rasmni Canvas orqali optimallashtirish va siqish (max 800px, 82% sifat)
      const compressedDataUrl = await this.compressImage(file, 800, 0.82);
      
      // Hajmini aniqlash
      const approximateSizeKb = Math.round((compressedDataUrl.length * 3 / 4) / 1024);
      const sizeText = `${approximateSizeKb} KB (optimallashtirildi)`;

      // Asosiy qiymatga yozish
      document.getElementById('prodImage').value = compressedDataUrl;

      // Oldindan ko'rishni yoqish
      this.showImagePreview(compressedDataUrl, file.name, sizeText);
    } catch (err) {
      console.error("Rasm yuklashda xatolik:", err);
      alert("Rasmni yuklashda xatolik yuz berdi. Iltimos qaytadan urinib ko'ring.");
    }
  },

  compressImage(file, maxWidth = 800, quality = 0.82) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;

          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);

          // Data URL ko'rinishida olish
          const compressed = canvas.toDataURL('image/jpeg', quality);
          resolve(compressed);
        };
        img.onerror = () => reject(new Error("Rasm formatini o'qib bo'lmadi"));
        img.src = e.target.result;
      };
      reader.onerror = () => reject(new Error("Faylni o'qishda xatolik"));
      reader.readAsDataURL(file);
    });
  },

  showImagePreview(src, name = 'Rasm biriktirildi', size = 'Tayyor') {
    const previewContainer = document.getElementById('imagePreviewContainer');
    const previewImg = document.getElementById('imagePreviewElement');
    const previewTitle = document.getElementById('imagePreviewName');
    const previewSize = document.getElementById('imagePreviewSize');

    if (previewImg) previewImg.src = src;
    if (previewTitle) previewTitle.textContent = name;
    if (previewSize) previewSize.textContent = size;
    if (previewContainer) previewContainer.classList.add('active');
  },

  clearSelectedImage() {
    const previewContainer = document.getElementById('imagePreviewContainer');
    const previewImg = document.getElementById('imagePreviewElement');
    const hiddenInput = document.getElementById('prodImage');
    const fileInput = document.getElementById('prodFileInput');
    const urlInput = document.getElementById('prodImageUrlInput');

    if (previewImg) previewImg.src = '';
    if (previewContainer) previewContainer.classList.remove('active');
    if (hiddenInput) hiddenInput.value = '';
    if (fileInput) fileInput.value = '';
    if (urlInput) urlInput.value = '';
  },

  setupImageUploadEvents() {
    const dropZone = document.getElementById('dropZone');
    const fileInput = document.getElementById('prodFileInput');
    const urlInput = document.getElementById('prodImageUrlInput');

    // Drop-zone bosilganda rasm tanlash oynasini ochish
    if (dropZone && fileInput) {
      dropZone.addEventListener('click', (e) => {
        if (e.target !== fileInput) {
          fileInput.click();
        }
      });
      fileInput.addEventListener('click', (e) => {
        e.stopPropagation();
      });
    }

    // Fayl tanlanganda
    fileInput?.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        this.handleFileUpload(e.target.files[0]);
      }
    });

    // Drag and Drop
    if (dropZone) {
      ['dragenter', 'dragover'].forEach(eventName => {
        dropZone.addEventListener(eventName, (e) => {
          e.preventDefault();
          e.stopPropagation();
          dropZone.classList.add('dragover');
        });
      });

      ['dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, (e) => {
          e.preventDefault();
          e.stopPropagation();
          dropZone.classList.remove('dragover');
        });
      });

      dropZone.addEventListener('drop', (e) => {
        if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
          this.handleFileUpload(e.dataTransfer.files[0]);
        }
      });
    }

    // URL maydoniga yozilganda
    urlInput?.addEventListener('input', (e) => {
      const val = e.target.value.trim();
      const hiddenInput = document.getElementById('prodImage');
      if (val) {
        if (hiddenInput) hiddenInput.value = val;
        this.showImagePreview(val, "Internet rasmi", "URL orqali");
      } else {
        if (hiddenInput) hiddenInput.value = '';
        this.clearSelectedImage();
      }
    });
  },

  closeProductModal() {
    const modal = document.getElementById('productFormModal');
    const backdrop = document.getElementById('productModalBackdrop');
    if (modal) modal.classList.remove('active');
    if (backdrop) backdrop.classList.remove('active');
    document.body.style.overflow = '';
  },

  saveProductFromForm(e) {
    e.preventDefault();
    const idVal = document.getElementById('editProductId').value;
    const isEdit = Boolean(idVal);

    const categoryNames = {
      'skincare': 'Yuz parvarishi',
      'makeup': 'Makiyaj',
      'haircare': 'Soch parvarishi',
      'fragrance': 'Atirlar'
    };

    const categoryKey = document.getElementById('prodCategory').value;
    const products = window.DB.getProducts();

    const productData = {
      id: isEdit ? Number(idVal) : Date.now(),
      name: document.getElementById('prodName').value.trim(),
      category: categoryKey,
      categoryName: categoryNames[categoryKey] || 'Kosmetika',
      price: Number(document.getElementById('prodPrice').value.replace(/\D/g, '')) || 0,
      size: document.getElementById('prodSize').value.trim(),
      skinType: document.getElementById('prodSkinType').value.trim(),
      image: document.getElementById('prodImage').value.trim() || 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80',
      badge: document.getElementById('prodBadge').value.trim(),
      isBestSeller: document.getElementById('prodIsBestSeller').checked,
      description: document.getElementById('prodDescription').value.trim(),
      ingredients: document.getElementById('prodIngredients').value.trim(),
      howToUse: document.getElementById('prodHowToUse').value.trim()
    };

    if (isEdit) {
      const idx = products.findIndex(p => p.id === Number(idVal));
      if (idx > -1) {
        products[idx] = { ...products[idx], ...productData };
      }
    } else {
      products.unshift(productData);
    }

    window.DB.saveProducts(products);
    this.closeProductModal();
    this.renderProducts();
    alert(isEdit ? "Mahsulot muvaffaqiyatli yangilandi!" : "Yangi mahsulot qo'shildi!");
  },

  deleteProduct(productId) {
    if (!confirm("Ushbu mahsulotni ro'yxatdan o'chirishga aminmisiz?")) return;
    let products = window.DB.getProducts();
    products = products.filter(p => p.id !== productId);
    window.DB.saveProducts(products);
    this.renderProducts();
  },

  /* ==========================================================================
     3. TELEGRAM VA TIZIM SOZLAMALARI
     ========================================================================== */
  renderSettings() {
    const config = window.TelegramService.getConfig();
    const tokenInput = document.getElementById('settingTelegramToken');
    const chatIdInput = document.getElementById('settingTelegramChatId');

    if (tokenInput) tokenInput.value = config.botToken || '';
    if (chatIdInput) chatIdInput.value = config.chatId || '';
  },

  saveTelegramSettings(e) {
    e.preventDefault();
    const token = document.getElementById('settingTelegramToken').value.trim();
    const chatId = document.getElementById('settingTelegramChatId').value.trim();

    window.TelegramService.saveConfig(token, chatId);
    alert("Telegram sozlamalari muvaffaqiyatli saqlandi!");
  },

  async sendTestTelegramMessage() {
    const token = document.getElementById('settingTelegramToken').value.trim();
    const chatId = document.getElementById('settingTelegramChatId').value.trim();

    if (!token || !chatId) {
      alert("Iltimos, avval Bot Token va Chat ID maydonlarini to'ldiring.");
      return;
    }

    try {
      const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: "✨ <b>Velure Kosmetika Butigi</b>\n\nTelegram bot integratsiyasi muvaffaqiyatli ulandi! Endi barcha yangi buyurtmalar ushbu chatga kelib tushadi.",
          parse_mode: 'HTML'
        })
      });

      const res = await response.json();
      if (res.ok) {
        alert("Ajoyib! Telegramingizga test xabar yuborildi.");
      } else {
        alert("Xatolik: " + res.description);
      }
    } catch (err) {
      alert("Tarmoq xatosi yoki Token noto'g'ri: " + err.message);
    }
  },

  /* --------------------------------------------------------------------------
     Narx formatlash (Har 3 xonadan / 1000liklardan keyin nuqta qo'yish)
     -------------------------------------------------------------------------- */
  formatPriceWithDots(val) {
    if (val === undefined || val === null || val === '') return '';
    const digits = String(val).replace(/\D/g, '');
    if (!digits) return '';
    return digits.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  },

  setupPriceMask() {
    const priceInput = document.getElementById('prodPrice');
    if (!priceInput) return;

    priceInput.addEventListener('input', (e) => {
      const originalVal = e.target.value;
      const digits = originalVal.replace(/\D/g, '');
      if (!digits) {
        e.target.value = '';
        return;
      }
      // Masalan: 100000 => 100.000, 1850000 => 1.850.000
      e.target.value = digits.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    });
  }
};

window.AdminApp = AdminApp;

document.addEventListener('DOMContentLoaded', () => {
  AdminApp.checkAuth();
  AdminApp.setupImageUploadEvents();
  AdminApp.setupPriceMask();

  // Login formasi
  const loginForm = document.getElementById('adminLoginForm');
  loginForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const pass = document.getElementById('adminPasswordInput').value;
    AdminApp.login(pass);
  });

  // Mahsulot formasi
  const prodForm = document.getElementById('productAdminForm');
  prodForm?.addEventListener('submit', (e) => AdminApp.saveProductFromForm(e));

  // Sozlamalar formasi
  const settingsForm = document.getElementById('telegramSettingsForm');
  settingsForm?.addEventListener('submit', (e) => AdminApp.saveTelegramSettings(e));
});
