/**
 * Ma'lumotlar bazasi (Dastlabki namunaviy mahsulotlar)
 * Falsafa: Tabiiy, minimalist va premium kosmetika katalogi
 * Hujjat: project-context.md, dizayn-context.md
 */

const INITIAL_PRODUCTS = [
  {
    id: 1,
    name: "Hydra Glow Niacinamide Zardobi",
    category: "skincare",
    categoryName: "Yuz parvarishi",
    price: 185000,
    size: "30 ml",
    skinType: "Barcha teri turlariga",
    isBestSeller: true,
    badge: "Best Seller",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1608248597358-1f14376378ba?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Teri rangini bir xilda tiniqlashtiruvchi, mayda ajinlarni tekislovchi va chuqur namlantiruvchi yengil zardob. 10% Niasinamid va gialuron kislotasi terining tabiiy himoya to'sig'ini tiklaydi hamda sog'lom shaffof jilo bag'ishlaydi.",
    ingredients: "Suv (Aqua), Niacinamide (10%), Hyaluronic Acid, Centella Asiatica ekstrakti, Glitserin, Pantenol (Vitamin B5), Allantoin, Fenoksietanol.",
    howToUse: "Ertalab va kechqurun tozalangan yuz va bo'yin terisiga 3-4 tomchi tomizing. Barmoqlar uchi bilan mayin bosib singdiring. So'ngra namlantiruvchi krem surting."
  },
  {
    id: 2,
    name: "Velvet Lip Tint — Peachy Petal",
    category: "makeup",
    categoryName: "Makiyaj",
    price: 95000,
    size: "4.5 g",
    skinType: "Barcha teri turlariga",
    isBestSeller: true,
    badge: "Top Tanlov",
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Lablarda baxmalsimon mayin qoplama hosil qiluvchi tinch shaftoli rangli lab tinti. Lablarni quritmaydi, kun bo'yi tabiiy va toza ko'rinishni saqlaydi.",
    ingredients: "Dimethicone, Jojoba yog'i, Vitamin E, Shea yog'i, Tabiiy mineral pigmentlar, Shaftoli urug'i ekstrakti.",
    howToUse: "Maxsus applikator yordamida lab markazidan chetlariga qarab yengil yoying. Chuqurroq rang berish uchun ikkinchi qatlamni surting."
  },
  {
    id: 3,
    name: "Ceramide Barrier Tiklovchi Krem",
    category: "skincare",
    categoryName: "Yuz parvarishi",
    price: 210000,
    size: "50 ml",
    skinType: "Quruq va sezgir teri",
    isBestSeller: true,
    badge: "Tavsiya etiladi",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Shahar changi, sovuq havo va stressdan charchagan quruq terini 24 soat davomida himoya qiluvchi intensiv krem. Keramidlar kompleksi terining himoya qatlamini tiklaydi va namlik yo'qolishining oldini oladi.",
    ingredients: "Ceramide NP, Ceramide AP, Fitosfingozin, Squalane, Yulaf ekstrakti, Tokoferol (Vitamin E).",
    howToUse: "Ertalab va kechqurun terini tozalab zardob surtgandan so'ng, yetarli miqdordagi kremni yuzga bir tekis tarqating."
  },
  {
    id: 4,
    name: "Silky Nourishing Soch Moyi",
    category: "haircare",
    categoryName: "Soch parvarishi",
    price: 175000,
    size: "60 ml",
    skinType: "Barcha soch turlariga",
    isBestSeller: true,
    badge: "Best Seller",
    image: "https://images.unsplash.com/photo-1608248597358-1f14376378ba?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1608248597358-1f14376378ba?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Quruq, gullagan va bo'yalgan sochlarni og'irlashtirmasdan jilolantiruvchi yengil argan va kameliya moyi. Sochlarni ipakdek silliq qiladi va fenda quritishdagi issiqlikdan asraydi.",
    ingredients: "Argan moyi, Kameliya urug'i moyi, Shirin bodom yog'i, E vitamini, Efir moylari kompozitsiyasi.",
    howToUse: "Sochni yuvgandan so'ng nam yoki quruq sochlarning o'rta qismidan uchlariga 2-3 tomchi surting. Ildizga surtish shart emas."
  },
  {
    id: 5,
    name: "Maison Blanc Botanique Atiri",
    category: "fragrance",
    categoryName: "Atirlar",
    price: 340000,
    size: "50 ml",
    skinType: "Barcha teri turlariga",
    isBestSeller: false,
    badge: "Yangi",
    image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Yangi terilgan oq gullar, yashil choy barglari va iliq sadr daraxti notalari uyg'unlashgan nafis va sokin ifor. Ko'ngilga xotirjamlik bag'ishlovchi toza va nozik kompozitsiya.",
    ingredients: "Spirt Denat, Parfyum kompozitsiyasi (Oq yasmin, Yashil choy, Bergamot, Sadr daraxti, Oq mushk), Suv.",
    howToUse: "Bo'yin, bilak va quloq orqasidagi puls nuqtalariga 15-20 sm masofadan seping. Ishqalamang."
  },
  {
    id: 6,
    name: "Gentle Cloud Penka Penkasi",
    category: "skincare",
    categoryName: "Yuz parvarishi",
    price: 135000,
    size: "150 ml",
    skinType: "Sezgir va aralash teri",
    isBestSeller: false,
    badge: "Yumshoq formula",
    image: "https://images.unsplash.com/photo-1556228722-d0b719460288?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1556228722-d0b719460288?auto=format&fit=crop&w=800&q=80"
    ],
    description: "pH 5.5 muvozanatli, terini tortishmaydigan va ko'zni achitmaydigan bulutdek yengil yuvinish ko'pigi. Teridagi ortiqcha yog' va kirlarni quritmasdan nozik tozalaydi.",
    ingredients: "Kameleya guli suvi, Kokamidopropil betain, Glitserin, Pantenol, Choy daraxti ekstrakti.",
    howToUse: "Kaftingizga 1-2 bosim ko'pik oling, namlangan yuzga aylanma harakatlar bilan massaj qiling va iliq suvda yuvib tashlang."
  },
  {
    id: 7,
    name: "Luminous Silk Qizarish (Blush)",
    category: "makeup",
    categoryName: "Makiyaj",
    price: 110000,
    size: "6 g",
    skinType: "Barcha teri turlariga",
    isBestSeller: false,
    badge: "Trend",
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Yonoqlarga tabiiy quyosh nuri tegib turgandek iliq va shaffof jilo beruvchi mineral rumyana. Kukun ko'rinishida bo'lsa-da, teriga ipak kabi silliq singadi.",
    ingredients: "Mika, Talk, Kremniy dioksidi, Macadamia urug'i yog'i, Mineral pigmentlar.",
    howToUse: "Yumshoq cho'tka yordamida yonoqlarning ko'tarilgan qismiga yengil tekkizib, chakka tomon yuqoriga yoying."
  },
  {
    id: 8,
    name: "Rosemary & Biotin Soch Toniki",
    category: "haircare",
    categoryName: "Soch parvarishi",
    price: 155000,
    size: "100 ml",
    skinType: "Zaif va to'kiluvchan sochlar",
    isBestSeller: false,
    badge: "Yangi",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Soch ildizlarini mustahkamlovchi, to'kilishini kamaytiruvchi va yangi sochlar o'sishini faollashtiruvchi tabiiy rozmarin va biotinli bosh terisi tonigi.",
    ingredients: "Rozmarin gidrolati, Biotin, Kofein, Yalpiz efir moyi, Pantenol, Salitsil kislotasi (0.2%).",
    howToUse: "Soch ildizlariga sepib, barmoq uchlari bilan 2-3 daqiqa davomida massaj qiling. Yuvib tashlanmaydi."
  },
  {
    id: 9,
    name: "Velvet Amber & Vanilla Eau de Parfum",
    category: "fragrance",
    categoryName: "Atirlar",
    price: 380000,
    size: "50 ml",
    skinType: "Barcha teri turlariga",
    isBestSeller: true,
    badge: "Eksklyuziv",
    image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Qaymoqli Madagaskar vanili, iliq qahrabo (amber) va qovurilgan tonka donachalarining jozibador va iliq simfoniyasi. Oqshom va maxsus kunlar uchun unutilmas shleyf qoldiradi.",
    ingredients: "Spirt Denat, Parfyumeriya konsentrati (Madagaskar vanili, Amber, Tonka loviyasi, Zangori mushk), Suv.",
    howToUse: "Kiyimga yoki bilak va bo'yin sohasiga purkang. Parfyum kun bo'yi o'z ohangini o'zgartirib ochiladi."
  },
  {
    id: 10,
    name: "Daily Mineral Sunscreen SPF 50+",
    category: "skincare",
    categoryName: "Yuz parvarishi",
    price: 195000,
    size: "50 ml",
    skinType: "Barcha teri turlariga (sezgir ham)",
    isBestSeller: true,
    badge: "SPF Himoya",
    image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Oq dog' qoldirmaydigan, terini yog'latmaydigan va UVA/UVB nurlaridan to'liq himoyalovchi 100% mineral quyosh kremi. Sink oksidi va yashil choy ekstrakti bilan boyitilgan.",
    ingredients: "Zinc Oxide (18%), Yashil choy ekstrakti, Glitserin, Tokoferol, Centella Asiatica.",
    howToUse: "Ko'chaga chiqishdan 15 daqiqa oldin teriga bir tekis surting. Quyosh ostida har 2-3 soatda yangilang."
  }
];

const STORAGE_KEYS = {
  PRODUCTS: 'malika_cosmetics_products',
  CART: 'malika_cosmetics_cart',
  ORDERS: 'malika_cosmetics_orders'
};

/**
 * Mahsulotlarni LocalStorage dan olish (agar bo'sh bo'lsa dastlabkilarini yozish)
 */
function getProducts() {
  const stored = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
  if (!stored) {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(INITIAL_PRODUCTS));
    return INITIAL_PRODUCTS;
  }
  try {
    return JSON.parse(stored);
  } catch (e) {
    console.error("Mahsulotlarni o'qishda xatolik:", e);
    return INITIAL_PRODUCTS;
  }
}

/**
 * Yangilangan mahsulotlarni saqlash (Admin CRUD uchun)
 */
function saveProducts(products) {
  localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
}

/**
 * ID bo'yicha yagona mahsulotni topish
 */
function getProductById(id) {
  const products = getProducts();
  return products.find(p => p.id === Number(id)) || null;
}

/**
 * Narxni chiroyli formatda chiqarish (masalan: 185 000 so'm)
 */
function formatPrice(amount) {
  if (typeof amount !== 'number') amount = Number(amount) || 0;
  return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so'm";
}

// Global window obyektiga biriktirish (brauzer modulsiz toza JS da ishlashi uchun)
window.DB = {
  INITIAL_PRODUCTS,
  STORAGE_KEYS,
  getProducts,
  saveProducts,
  getProductById,
  formatPrice
};
