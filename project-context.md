# Loyiha Konteksti (`project-context.md`)

## 1. Loyiha Haqida Umumiy Ma'lumot
- **Loyiha nomi:** Ayollar uchun zamonaviy va minimalist kosmetika onlayn-do'koni (MVP / V1).
- **Maqsadli auditoriya:** Sifatli parvarish va dekorativ kosmetika izlayotgan ayollar va qizlar.
- **Loyiha holati:** O'quv-amaliy va real ishga tushirishga tayyor bo'ladigan birinchi versiya (V1). Asosiy e'tibor toza kod, soddalik, tezlik va foydalanuvchi qulayligiga (UX) qaratilgan.

## 2. Funksional Chegaralar (V1 Doirasi)
Loyihani ortiqcha murakkablashtirmaslik uchun V1 versiyada quyidagi qarorlar qabul qilingan:
- **Ro'yxatdan o'tish (User Auth) YO'Q:** Mijozlar saytga kirib, ro'yxatdan o'tmasdan erkin xarid qilishadi. Bu konversiyani oshiradi va tizimni yengil saqlaydi.
- **Onlayn to'lov tizimi YO'Q:** Click, Payme yoki karta ulash funksiyalari V1 da bo'lmaydi.
- **Buyurtma oqimi:** Mijoz savatchani to'ldiradi -> Ism, telefon raqam va manzil kiritadi -> Buyurtma bir vaqtning o'zida **Admin Panel bazasiga** saqlanadi va **Telegram Bot** orqali do'kon egasiga (adminga) yuboriladi.

## 3. Sayt Tuzilishi (Information Architecture)

### A. Mijoz (User) Qismi (4 ta asosiy nuqta)
1. **Bosh sahifa (`index.html`):**
   - Minimalist Header (Logotip, menyu, qidiruv, savatcha).
   - Hero Banner (Asosiy taklif, estetik rasm va "Katalogga o'tish" tugmasi).
   - Kategoriyalar bo'limi (*Yuz parvarishi*, *Makiyaj*, *Soch parvarishi*, *Atirlar*).
   - *Best Sellers* (Eng sara 4–8 ta mahsulot).
   - Qisqacha ishonch bloki (100% original mahsulotlar, Tezkor yetkazib berish).
2. **Katalog sahifasi (`catalog.html`):**
   - Kategoriyalar bo'yicha tezkor filter tugmalari (*Barchasi*, *Skincare*, *Makeup* va h.k.).
   - Saralash (*Yangi qo'shilganlar*, *Arzondan qimmatga*, *Qimmatdan arzonga*).
   - Jonli qidiruv (*Instant Search*).
   - Mahsulotlar to'ri (Grid).
3. **Mahsulot ichki sahifasi (`product.html`):**
   - Chapda: Asosiy rasm va qo'shimcha rakurslar galereyasi.
   - O'ngda: Nomi, narxi, hajmi, teri turi yorlig'i (*Quruq teri*, *Yog'li teri*, *Barcha turlar uchun*), miqdor tanlash va *"Savatchaga qo'shish"* tugmasi.
   - Ochilib-yopiladigan (*Accordion*) ma'lumotlar: *Tavsif*, *Tarkibi (Ingredients)*, *Qo'llash usuli*.
4. **Slide-Over Savatcha va Checkout Modali:**
   - Savatcha yon paneldan ochiladi.
   - *"Buyurtma berish"* bosilganda ixcham modal oyna ochiladi: Ism, Telefon (`+998`), Manzil/Izoh va *"Tasdiqlash"* tugmasi.

### B. Admin Qismi (`admin.html`)
- Oddiy parol/login bilan himoyalangan boshqaruv sahifasi.
- **1-bo'lim: Mahsulotlar boshqaruvi (CRUD):**
  - Yangi mahsulot qo'shish (Nomi, narxi, kategoriyasi, teri turi, hajmi, rasmi, tavsifi).
  - Mavjud mahsulotni tahrirlash yoki o'chirish.
- **2-bo'lim: Buyurtmalar ro'yxati:**
  - Tushgan buyurtmalar jadvali (ID, Mijoz ismi, telefoni, manzili, mahsulotlar ro'yxati, jami summa, vaqti).
  - Buyurtma holatini o'zgartirish (*Yangi*, *Tasdiqlandi*, *Yetkazildi*, *Bekor qilindi*).

## 4. Texnik Arxitektura (O'rganuvchi uchun qulay va zamonaviy stek)
Loyiha toza va tushunarli texnologiyalar asosida quriladi:
- **Frontend:** Semantik `HTML5`, zamonaviy `CSS3` (CSS Variables, Flexbox, Grid) va toza `Vanilla JavaScript (ES6+)`. Hech qanday og'ir freymvorklarsiz (React/Vue'siz) — tilning asoslarini mukammal o'zlashtirish uchun.
- **Ma'lumotlar bazasi (BaaS):** *Supabase* yoki *Firebase* (yoki boshlang'ich bosqichda test uchun `LocalStorage`, keyin bulutli bazaga ulash). Bu alohida murakkab backend yozmasdan turib mahsulotlarni va buyurtmalarni real bazada saqlash imkonini beradi.
- **Telegram Integratsiyasi:** Telegram Bot API (`https://api.telegram.org/bot<TOKEN>/sendMessage`) orqali JavaScript `fetch()` so'rovi yordamida buyurtma ma'lumotlarini to'g'ridan-to'g'ri adminning Telegramiga yuborish.

## 5. Telegram Xabar Shablon Format
Buyurtma tasdiqlanganda adminga quyidagi ko'rinishda xabar boradi:
```text
YANGI BUYURTMA #101

Mijoz: Malika
Telefon: +998 90 123 45 67
Manzil: Toshkent sh., Chilonzor tumani

Mahsulotlar:
1. Hydra Glow Serum (30ml) — 1 x 185 000 so'm
2. Velvet Lip Tint — 2 x 90 000 so'm

Jami summa: 365 000 so'm
Sana: 21.11.2026 15:00
```
