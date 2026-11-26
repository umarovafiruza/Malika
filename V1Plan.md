# V1 Loyiha Yaratilish Rejasi (`V1Plan.md`)

Ushbu reja loyihani noldan boshlab, bosqichma-bosqich, tartibli va xatolarsiz yakunlash uchun ishlab chiqilgan. Har bir bosqich tugagach, natija tekshiriladi va keyingi qadamga o'tiladi.

---

## 1-Bosqich: Tayyorgarlik va Loyiha Strukturasi (1-kun)
**Maqsad:** Ish muhitini sozlash, papkalar tuzilmasini yaratish va dizayn tizimini (CSS o'zgaruvchilarni) kodga tushirish.
- [x] Loyiha papkalarini yaratish:
  - `index.html`, `catalog.html`, `product.html`, `admin.html`
  - `css/` (`variables.css`, `style.css`, `responsive.css`)
  - `js/` (`data.js`, `cart.js`, `app.js`, `telegram.js`, `admin.js`)
  - `assets/images/` (namunaviy mahsulot rasmlari)
- [x] Google Fonts orqali *Playfair Display* va *Inter* shriftlarini ulash.
- [x] `variables.css` faylida `dizayn-context.md` dagi barcha ranglar, shrift o'lchamlari va bo'shliqlarni CSS o'zgaruvchilar (`--bg-main`, `--text-primary` va h.k.) sifatida e'lon qilish.
- [x] Test uchun 8–10 ta namunaviy kosmetika mahsulotidan iborat `data.js` (JSON massiv) tayyorlash.

## 2-Bosqich: Asosiy UI Komponentlar va Bosh Sahifa (2–3-kunlar)
**Maqsad:** Saytning vizual qiyofasini shakllantirish va asosiy vitrinani yaratish.
- [x] Minimalist **Header** (Logotip, menyu, qidiruv tugmasi, savatcha hisoblagichi) va **Footer** yasash.
- [x] Bosh sahifadagi **Hero Banner** bo'limini chiroyli tipografika va CTA tugmasi bilan yaratish.
- [x] **Kategoriyalar** blokini (4 ta asosiy yo'nalish) joylashtirish.
- [x] **Mahsulot kartochkasi** komponentini yaratish (hover effektlari bilan) va *Best Sellers* bo'limiga 4–8 ta mahsulotni JavaScript orqali dinamik chiqarish.
- [x] Mobil qurilmalar uchun moslashuvchanlikni (Responsivlik) tekshirish.

## 3-Bosqich: Katalog va Mahsulot Ichki Sahifasi (4–5-kunlar)
**Maqsad:** Mijozga mahsulotlarni qulay topish va batafsil o'rganish imkoniyatini berish.
- [x] **Katalog sahifasi (`catalog.html`):**
  - Kategoriya tugmalari bo'yicha filtrlash funksiyasini yozish.
  - Narx bo'yicha saralash (arzon/qimmat) mantiqini qo'shish.
  - Jonli qidiruv (*Instant Search*) funksiyasini ulash.
- [x] **Mahsulot sahifasi (`product.html`):**
  - URL parametr (`?id=1`) orqali tanlangan mahsulot ma'lumotlarini avtomatik yuklash.
  - Rasmlar galereyasi (asosiy rasmni almashtirish) va teri turi yorlig'ini ko'rsatish.
  - *Accordion* (ochilib-yopiladigan) bloklarda tarkib va qo'llash usulini chiqarish.

## 4-Bosqich: Savatcha (Slide-Over) va Checkout Tizimi (6–7-kunlar)
**Maqsad:** Xarid qilish jarayonini silliq va xatosiz ishlashini ta'minlash.
- [x] O'ng tomondan chiqadigan **Slide-Over Savatcha** oynasini yasash.
- [x] Savatchaga mahsulot qo'shish, sonini oshirish/kamaytirish (`+`/`-`), o'chirish va jami summani hisoblash funksiyalarini yozish.
- [x] Savatcha ma'lumotlarini `LocalStorage` da saqlash (sahifa yangilanganda savatcha o'chib ketmasligi uchun).
- [x] **Checkout Modali:** Ism, telefon raqam (`+998` format tekshiruvi bilan) va manzil kiritish formasini yaratish.

## 5-Bosqich: Telegram Bot va Admin Panel Integratsiyasi (8–10-kunlar)
**Maqsad:** Buyurtmalarni qabul qilish va do'konni boshqarish tizimini ishga tushirish.
- [x] Telegramda `@BotFather` orqali yangi bot ochish, Token va Admin ID olish.
- [x] `telegram.js` faylida buyurtma ma'lumotlarini chiroyli formatlab Telegram API orqali adminga yuborish funksiyasini yozish.
- [x] **Ma'lumotlar bazasini ulash (Supabase yoki Firebase / LocalStorage):**
  - Mahsulotlar jadvali (`products`) va Buyurtmalar jadvali (`orders`) yaratish.
  - Buyurtma berilganda ham bazaga yozish, ham Telegramga yuborish.
- [x] **Admin Panel (`admin.html`):**
  - Parol bilan kirish oynasi.
  - Yangi mahsulot qo'shish, tahrirlash va o'chirish interfeysi.
  - Buyurtmalar ro'yxatini ko'rish va statusini yangilash.

## 6-Bosqich: Yakuniy Tekshiruv va Ishga Tushirish (11–12-kunlar)
**Maqsad:** Xatolarni tuzatish, tezlikni oshirish va saytni internetga joylash (Deploy).
- [ ] Barcha tugmalar, formalar, telefon raqam validatsiyasi va Telegram xabarlarini turli qurilmalarda (iPhone, Android, Desktop) test qilish.
- [ ] Rasmlarni optimallashtirish (WebP formatga o'tkazish, hajmini kichraytirish — sayt tez ochilishi uchun).
- [ ] Loyihani **GitHub** ga yuklash va **Vercel** yoki **Netlify** orqali bepul domenga joylash.
