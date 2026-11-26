/**
 * Telegram Integratsiyasi va Buyurtmalarni saqlash tizimi
 * Hujjat: project-context.md, V1Plan.md
 */

const TelegramService = {
  // Standart konfiguratsiya (LocalStorage dan o'qiladi yoki admin orqali kiritiladi)
  getConfig() {
    const savedConfig = localStorage.getItem('malika_telegram_config');
    if (savedConfig) {
      try {
        const parsed = JSON.parse(savedConfig);
        if (parsed.botToken && parsed.chatId) return parsed;
      } catch (e) {}
    }
    return {
      botToken: '8505610601:AAFDv0hTMiYETaYaUvznKvnwzv0XeJOUq8I',
      chatId: '5184349641',
      botUsername: 'cosmeticsMalikabot',
      isEnabled: true
    };
  },

  saveConfig(botToken, chatId) {
    localStorage.setItem('malika_telegram_config', JSON.stringify({
      botToken: botToken.trim(),
      chatId: chatId.trim(),
      isEnabled: Boolean(botToken && chatId)
    }));
  },

  /**
   * Yangi buyurtma yaratish va yuborish
   * @param {Object} customer - { name, phone, address, note }
   * @param {Array} items - Savatchadagi mahsulotlar
   * @param {Number} totalAmount - Jami summa
   */
  async submitOrder(customer, items, totalAmount) {
    const orders = this.getStoredOrders();
    const orderNumber = orders.length > 0 ? (orders[0].orderNumber || 100) + 1 : 101;
    const now = new Date();
    
    // Sana formati: DD.MM.YYYY HH:mm
    const formattedDate = `${String(now.getDate()).padStart(2, '0')}.${String(now.getMonth() + 1).padStart(2, '0')}.${now.getFullYear()} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const orderRecord = {
      id: Date.now(),
      orderNumber: orderNumber,
      customer: {
        name: customer.name.trim(),
        phone: customer.phone.trim(),
        address: customer.address.trim(),
        note: customer.note ? customer.note.trim() : ''
      },
      items: items.map(item => ({
        id: item.id,
        name: item.name,
        size: item.size || '',
        price: item.price,
        quantity: item.quantity,
        total: item.price * item.quantity
      })),
      totalAmount: totalAmount,
      date: formattedDate,
      status: 'Yangi', // 'Yangi' | 'Tasdiqlandi' | 'Yetkazildi' | 'Bekor qilindi'
      sentToTelegram: false
    };

    // 1. Avval mahalliy bazaga saqlaymiz (Admin panel uchun)
    orders.unshift(orderRecord);
    localStorage.setItem('malika_cosmetics_orders', JSON.stringify(orders));

    // 2. Telegram xabarini tayyorlash
    const message = this.formatTelegramMessage(orderRecord);

    // 3. Telegram API orqali yuborish
    const config = this.getConfig();
    if (config.botToken && config.chatId) {
      try {
        const response = await fetch(`https://api.telegram.org/bot${config.botToken}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: config.chatId,
            text: message,
            parse_mode: 'HTML'
          })
        });

        const result = await response.json();
        if (result.ok) {
          orderRecord.sentToTelegram = true;
          this.updateOrder(orderRecord);
        } else {
          console.warn("Telegram API xabarnoma yuborilmadi:", result.description);
        }
      } catch (err) {
        console.warn("Telegramga ulanishda tarmoq xatosi:", err);
      }
    } else {
      console.info("Telegram Bot Token va Chat ID kiritilmagan. Buyurtma Admin panel bazasiga saqlandi.");
    }

    return orderRecord;
  },

  /**
   * Telegram xabar shablonini formatlash (Hujjatdagi standart bo'yicha)
   */
  formatTelegramMessage(order) {
    let itemsText = order.items.map((it, idx) => {
      const sizeText = it.size ? ` (${it.size})` : '';
      const priceText = window.DB ? window.DB.formatPrice(it.price) : `${it.price.toLocaleString()} so'm`;
      return `${idx + 1}. <b>${it.name}${sizeText}</b> — ${it.quantity} x ${priceText}`;
    }).join('\n');

    const totalText = window.DB ? window.DB.formatPrice(order.totalAmount) : `${order.totalAmount.toLocaleString()} so'm`;

    return `🛍 <b>YANGI BUYURTMA #${order.orderNumber}</b>\n\n` +
           `👤 <b>Mijoz:</b> ${order.customer.name}\n` +
           `📞 <b>Telefon:</b> ${order.customer.phone}\n` +
           `📍 <b>Manzil:</b> ${order.customer.address}\n` +
           (order.customer.note ? `💬 <b>Izoh:</b> ${order.customer.note}\n` : '') +
           `\n📦 <b>Mahsulotlar:</b>\n${itemsText}\n\n` +
           `💰 <b>Jami summa:</b> ${totalText}\n` +
           `🗓 <b>Sana:</b> ${order.date}`;
  },

  // Buyurtmalar ro'yxatini olish
  getStoredOrders() {
    try {
      const data = localStorage.getItem('malika_cosmetics_orders');
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  },

  // Mavjud buyurtmani yangilash (masalan, statusini)
  updateOrder(updatedOrder) {
    const orders = this.getStoredOrders();
    const index = orders.findIndex(o => o.id === updatedOrder.id);
    if (index > -1) {
      orders[index] = updatedOrder;
      localStorage.setItem('malika_cosmetics_orders', JSON.stringify(orders));
      window.dispatchEvent(new CustomEvent('orders:updated'));
    }
  }
};

window.TelegramService = TelegramService;
