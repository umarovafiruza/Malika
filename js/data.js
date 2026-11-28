/**
 * Ma'lumotlar bazasi (Haqiqiy kosmetika mahsulotlari katalogi)
 * Falsafa: Tabiiy, minimalist va premium kosmetika katalogi
 * Hujjat: project-context.md, dizayn-context.md
 */

const CATALOG_VERSION = '17';

const INITIAL_PRODUCTS = [
  {
    id: 1,
    name: "The Ordinary Niacinamide 10% + Zinc 1%",
    category: "skincare",
    categoryName: "Yuz parvarishi",
    price: 145000,
    size: "30 ml",
    skinType: "Yog'li, aralash va muammoli teri",
    isBestSeller: true,
    badge: "Best Seller",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Teri yog'lanishini muvozanatlashtiruvchi, kengaygan teshikchalarni toraytiruvchi va teri rangini tiniqlashtiruvchi mashhur Kanada zardobi. 10% Niasinamid va 1% Rux (Zinc PCA) yallig'lanish izlarini kamaytiradi.",
    ingredients: "Aqua (Water), Niacinamide (10%), Pentylene Glycol, Zinc PCA (1%), Dimethyl Isosorbide, Tamarindus Indica Seed Gum, Xanthan Gum, Isoceteth-20, Ethoxydiglycol, Phenoxyethanol, Chlorphenesin.",
    howToUse: "Ertalab va kechqurun kremdan oldin tozalangan yuz terisiga 2-3 tomchi tomizing. Ko'z atrofiga tekkizmang."
  },
  {
    id: 2,
    name: "Charlotte Tilbury Matte Revolution — Pillow Talk",
    category: "makeup",
    categoryName: "Makiyaj",
    price: 385000,
    size: "3.5 g",
    skinType: "Barcha teri turlariga",
    isBestSeller: true,
    badge: "Best Seller",
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Dunyodagi eng mashhur nyud-pushti tusli mat lab bo'yog'i. Lablarni quritmaydigan baxmal formula, orxideya va daraxt ekstraktlari bilan boyitilgan bo'lib, 10 soatgacha barqaror turadi.",
    ingredients: "Neopentyl Glycol Dicaprylate/Dicaprate, Trimethylolpropane Triisostearate, Dimethicone, Cera Microcristallina, Lipstick Tree & Orchid Extracts, Tocopherol (Vitamin E).",
    howToUse: "To'g'ridan-to'g'ri labga surting yoki yanada aniq kontur uchun lab qalamidan foydalaning."
  },
  {
    id: 4,
    name: "Olaplex No. 7 Bonding Oil",
    category: "haircare",
    categoryName: "Soch parvarishi",
    price: 355000,
    size: "30 ml",
    skinType: "Bo'yalgan va shikastlangan sochlar",
    isBestSeller: true,
    badge: "Best Seller",
    image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Sochlarni og'irlashtirmasdan yaltiroqlik, yumshoqlik va 232°C gacha termohimoya beruvchi konsentrlangan tiklovchi moy. Patented Olaplex molekulasi soch tolalarini ichkaridan mustahkamlaydi.",
    ingredients: "Dimethicone, Isohexadecane, C13-14 Isoparaffin, Coco-Caprylate, Phenyl Trimethicone, Bis-Aminopropyl Diglycol Dimaleate, Vitis Vinifera (Grape) Seed Oil, Morinda Citrifolia Fruit Powder.",
    howToUse: "Nam yoki quruq sochlarning o'rta qismidan uchlarigacha 2-3 tomchi surting. Fendan oldin ishlatish tavsiya etiladi."
  },
  {
    id: 5,
    name: "Yves Saint Laurent Libre Eau de Parfum",
    category: "fragrance",
    categoryName: "Atirlar",
    price: 390000,
    size: "15 ml",
    skinType: "Barcha teri turlariga",
    isBestSeller: true,
    badge: "Best Seller",
    image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Erkinlik va nafislik timsoli bo'lgan afsonaviy fransuz atiri. Fransuz lavandasi, Marokash apelsin guli, iliq Madagaskar vanili va oq mushk notalarining unutilmas uyg'unligi.",
    ingredients: "Alcohol, Parfum / Fragrance, Aqua / Water, Limonene, Linalool, Benzyl Salicylate, Hydroxycitronellal, Citronellol, Coumarin.",
    howToUse: "Bo'yin, bilak va quloq orqasidagi puls nuqtalariga 15-20 sm masofadan seping. Ishqalamang."
  },
  {
    id: 9,
    name: "Maison Francis Kurkdjian Baccarat Rouge 540 EDP",
    category: "fragrance",
    categoryName: "Atirlar",
    price: 400000,
    size: "11 ml",
    skinType: "Barcha teri turlariga",
    isBestSeller: true,
    badge: "Eksklyuziv",
    image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Dunyodagi eng hashamatli nisha parfyumlardan biri. Za'faron, yasmin, kulrang ambra va oq sadr daraxtining shirin-mineral notalari uzoq vaqt saqlanuvchi boy shleyf qoldiradi.",
    ingredients: "Alcohol, Parfum (Fragrance), Aqua (Water), Ethylhexyl Methoxycinnamate, Limonene, Benzyl Benzoate, Linalool.",
    howToUse: "Kiyimga yoki bilak va bo'yin sohasiga 1-2 marta purkang. Yuqori konsentratsiyali parfyum."
  },
  {
    id: 11,
    name: "CeraVe Moisturising Cream",
    category: "skincare",
    categoryName: "Yuz parvarishi",
    price: 260000,
    size: "177 ml",
    skinType: "Quruq va juda quruq teri",
    isBestSeller: false,
    badge: "Top Tanlov",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80"
    ],
    description: "3 ta muhim keramid va gialuron kislotasini o'z ichiga olgan chuqur namlantiruvchi krem. MVE texnologiyasi tufayli terini 24 soat davomida bosqichma-bosqich namlaydi, atirsiz va komedogen emas.",
    ingredients: "Aqua, Glycerin, Cetearyl Alcohol, Caprylic/Capric Triglyceride, Cetyl Alcohol, Ceteareth-20, Petrolatum, Ceramide NP, Ceramide AP, Ceramide EOP, Sodium Hyaluronate.",
    howToUse: "Ertalab va kechqurun toza yuz yoki tana terisiga kerakli miqdorda surting."
  },
  {
    id: 12,
    name: "Maybelline Lash Sensational Sky High Tush",
    category: "makeup",
    categoryName: "Makiyaj",
    price: 155000,
    size: "7.2 ml",
    skinType: "Sezgir ko'zlar uchun ham mos",
    isBestSeller: false,
    badge: "Top Tanlov",
    image: "assets/images/products/maybelline-sky-high.jpg",
    gallery: [
      "assets/images/products/maybelline-sky-high.jpg"
    ],
    description: "Bambuk ekstrakti va maxsus tolalar yordamida kipriklarni ildizidan uchigacha maksimal uzaytiruvchi va hajm beruvchi tush. Kun davomida to'kilmaydi va surkalmaydi.",
    ingredients: "Aqua, Propylene Glycol, Styrene/Acrylates/Ammonium Methacrylate Copolymer, Polyurethane-35, Cera Alba / Beeswax, Bambusa Vulgaris Extract.",
    howToUse: "Egiluvchan cho'tkani kiprik ildizidan uchigacha yuqoriga qarab harakatlantirib surting."
  },
  {
    id: 16,
    name: "Dior Miss Dior Blooming Bouquet EDT",
    category: "fragrance",
    categoryName: "Atirlar",
    price: 375000,
    size: "20 ml",
    skinType: "Barcha teri turlariga",
    isBestSeller: false,
    badge: "Yangi",
    image: "assets/images/products/miss-dior-blooming-bouquet.jpg",
    gallery: [
      "assets/images/products/miss-dior-blooming-bouquet.jpg"
    ],
    description: "Yangi ochilgan pion, Damashq atirguli, Kalabriya bergamoti va oq mushkning bahoriy va romantik guldastasi. Kundalik foydalanish uchun yengil va nafis atir.",
    ingredients: "Alcohol, Aqua (Water), Parfum (Fragrance), Limonene, Hexyl Cinnamal, Linalool, Benzyl Salicylate, Citronellol.",
    howToUse: "Kun davomida bo'yin va bilak sohasiga yengil purkang."
  },
  {
    id: 17,
    name: "Dr. Althea 345 Relief Cream",
    category: "skincare",
    categoryName: "Yuz parvarishi",
    price: 245000,
    size: "50 ml",
    skinType: "Muammoli, sezgir va aknega moyil teri",
    isBestSeller: true,
    badge: "Best Seller",
    image: "assets/images/products/dr-althea-345-cream.jpg",
    gallery: [
      "assets/images/products/dr-althea-345-cream.jpg"
    ],
    description: "Post-akne izlari va qizarishlarni tezda tinchlantiruvchi mashhur Koreys tiklovchi kremi. 3 ta oqartiruvchi, 4 ta oziqlantiruvchi va 5 ta tinchlantiruvchi komponentlar (Niasinamid, Pantenol, Opuntsiya ekstrakti, Resveratrol) uyg'unligidan iborat.",
    ingredients: "Water, Propanediol, Glycerin, Niacinamide, 1,2-Hexanediol, Panthenol, Centella Asiatica Leaf Water, Opuntia Ficus-Indica Stem Extract, Resveratrol, Ceramide NP, Sodium Hyaluronate.",
    howToUse: "Teri parvarishining yakuniy bosqichida toza yuz terisiga yetarli miqdorda surtib, mayin singdiring."
  },
  {
    id: 18,
    name: "Dr. Althea 147 Barrier Cream",
    category: "skincare",
    categoryName: "Yuz parvarishi",
    price: 255000,
    size: "50 ml",
    skinType: "Quruq, suvsizlangan va sezgir teri",
    isBestSeller: false,
    badge: "Tavsiya etiladi",
    image: "assets/images/products/dr-althea-147-cream.jpg",
    gallery: [
      "assets/images/products/dr-althea-147-cream.jpg"
    ],
    description: "Zaiflashgan teri himoya to'sig'ini chuqur tiklovchi va uzoq muddat namlikni saqlovchi krem. Azulene, 7 xil gialuron kislotasi va keramidlar terini mayin va elastik qiladi.",
    ingredients: "Water, Glycerin, Dipropylene Glycol, Cetearyl Alcohol, Guaiazulene, Paeonia Albiflora Flower Extract, Persea Gratissima (Avocado) Fruit Extract, Ceramide NP, Hydrolyzed Hyaluronic Acid.",
    howToUse: "Ertalab va kechqurun zardobdan so'ng yuz va bo'yin terisiga bir tekis surting."
  },
  {
    id: 19,
    name: "Dr. Althea 15% Niacinamide Purity Serum",
    category: "skincare",
    categoryName: "Yuz parvarishi",
    price: 230000,
    size: "30 ml",
    skinType: "Yog'li, aralash va pigmentatsiyaga moyil teri",
    isBestSeller: false,
    badge: "Yangi",
    image: "assets/images/products/dr-althea-niacinamide-serum.jpg",
    gallery: [
      "assets/images/products/dr-althea-niacinamide-serum.jpg"
    ],
    description: "63% Hippophae Rhamnoides (oblipixa) suvi va barqaror C vitamini asosidagi yorqinlashtiruvchi zardob. Teri rangini tekislaydi, dog'larni ochartiradi va tabiiy jilo beradi.",
    ingredients: "Hippophae Rhamnoides Water (63%), Niacinamide, 3-O-Ethyl Ascorbic Acid, Panthenol, Centella Asiatica Extract, Sodium Hyaluronate, Tocopherol.",
    howToUse: "Ertalab va kechqurun tonikdan keyin 2-3 tomchi surting. Kunduzi SPF krem bilan birga ishlating."
  },
  {
    id: 20,
    name: "AXIS-Y Dark Spot Correcting Glow Serum",
    category: "skincare",
    categoryName: "Yuz parvarishi",
    price: 195000,
    size: "50 ml",
    skinType: "Barcha teri turlariga (pigmentli ham)",
    isBestSeller: true,
    badge: "Best Seller",
    image: "assets/images/products/axis-y-dark-spot-serum.jpg",
    gallery: [
      "assets/images/products/axis-y-dark-spot-serum.jpg"
    ],
    description: "5% Niasinamid va skvalan asosidagi qora dog'lar va post-akne izlariga qarshi mashhur Koreys zardobi. Terini namlaydi, rangini tiniqlashtiradi va sog'lom porlash beradi.",
    ingredients: "Water, Glycerin, Niacinamide (5%), Sodium Hyaluronate, Propanediol, Erythritol, Butylene Glycol, Squalane, Oryza Sativa (Rice) Bran Extract, Hippophae Rhamnoides Fruit Extract, Papaya Fruit Extract.",
    howToUse: "Muammoli joylarga yoki butun yuzga surtib, to'liq singguncha yengil bosing."
  },
  {
    id: 21,
    name: "AXIS-Y Triple PDRN Barrier Boost Serum",
    category: "skincare",
    categoryName: "Yuz parvarishi",
    price: 210000,
    size: "50 ml",
    skinType: "Suvsizlangan, sezgir va aralash teri",
    isBestSeller: false,
    badge: "Trend",
    image: "assets/images/products/axis-y-pdrn-serum.jpg",
    gallery: [
      "assets/images/products/axis-y-pdrn-serum.jpg"
    ],
    description: "61% shuvoq (Mugwort) ekstrakti va qizil loviya granulalari bilan boyitilgan tozalovchi yuz niqobi. Teshikchalarni ortiqcha yog'dan tozalaydi, yallig'lanishni tinchlantiradi va terini silliqlaydi.",
    ingredients: "Artemisia Princeps Extract (61%), Kaolin, Dipropylene Glycol, Bentonite, Betaine, Phaseolus Angularis Seed Powder, Laminaria Japonica Extract, Centella Asiatica Extract.",
    howToUse: "Toza va quruq yuzga tekis qatlam qilib surting. 15 daqiqadan so'ng iliq suv bilan mayin massaj qilib yuving."
  },
  {
    id: 23,
    name: "LAGOM Cellup Gel To Water Cleanser",
    category: "skincare",
    categoryName: "Yuz parvarishi",
    price: 225000,
    size: "220 ml",
    skinType: "Quruq, normal va sezgir teri",
    isBestSeller: true,
    badge: "Top Tanlov",
    image: "assets/images/products/lagom-gel-to-water.jpg",
    gallery: [
      "assets/images/products/lagom-gel-to-water.jpg"
    ],
    description: "Ertalabki yuvinish uchun mo'ljallangan innovatsion gel-suv tozalagich. Teriga tekkanda suvga aylanib, tungi krem qoldiqlari va ortiqcha yog'ni teri namligini yo'qotmasdan tozalaydi.",
    ingredients: "Water, Dipropylene Glycol, PEG-6 Caprylic/Capric Glycerides, Glycerin, Hydrolyzed Vegetable Protein, Maltodextrin, Portulaca Oleracea Extract, Urea, Sapindus Mukorossi Fruit Extract.",
    howToUse: "Ertalab quruq yoki nam yuzga surtib, mayin massaj qiling va iliq suv bilan yuvib tashlang."
  },
  {
    id: 24,
    name: "LAGOM Cellup Micro Foam Cleanser",
    category: "skincare",
    categoryName: "Yuz parvarishi",
    price: 190000,
    size: "150 ml",
    skinType: "Barcha teri turlariga",
    isBestSeller: false,
    badge: "Yumshoq formula",
    image: "assets/images/products/lagom-micro-foam.jpg",
    gallery: [
      "assets/images/products/lagom-micro-foam.jpg"
    ],
    description: "Mikro-ko'pik hosil qiluvchi chuqur tozalovchi kechki penka. AQUALICIA® kompleksi teri hujayralarida namlikni saqlab qolgan holda makiyaj va chang qoldiqlarini to'liq ketkazadi.",
    ingredients: "Water, Glycerin, Palmitic Acid, Stearic Acid, Lauric Acid, Potassium Hydroxide, Myristic Acid, Hydrolyzed Vegetable Protein, Citrus Aurantium Bergamia Fruit Oil.",
    howToUse: "Nam kaftda oz miqdorda ko'pirtirib, yuzni massaj qiling va iliq suvda yuving."
  },
  {
    id: 25,
    name: "AXIS-Y Vegan Collagen Eye Serum",
    category: "skincare",
    categoryName: "Yuz parvarishi",
    price: 215000,
    size: "10 ml",
    skinType: "Barcha teri turlariga",
    isBestSeller: true,
    badge: "Yangi",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Maxsus sovutuvchi massaj rolikli ko'z atrofi zardobi. Vegan kollagen, 5 xil peptid va meva ekstraktlari ko'z ostidagi shish, qora doiralar va mayda ajinlarni kamaytiradi.",
    ingredients: "Water, Methylpropanediol, Glycerin, 1,2-Hexanediol, Niacinamide, Vegetable Collagen, Adenosine, Palmitoyl Tripeptide-1, Acetyl Hexapeptide-8, Sodium Hyaluronate.",
    howToUse: "Massaj rolikini ko'z osti terisiga yengil bosib, ichki burchakdan tashqi burchakka qarab surting."
  },
  {
    id: 28,
    name: "Dr. Althea Aqua Marine Watery Cream",
    category: "skincare",
    categoryName: "Yuz parvarishi",
    price: 240000,
    size: "50 ml",
    skinType: "Suvsizlangan, yog'li va aralash teri",
    isBestSeller: true,
    badge: "Yangi",
    image: "assets/images/products/dr-althea-aqua-cream.jpg",
    gallery: [
      "assets/images/products/dr-althea-aqua-cream.jpg"
    ],
    description: "Dengiz suvi, ko'k agava va 10 xil gialuron kislotasi bilan boyitilgan yengil suvli gel-krem. Terini og'irlashtirmasdan chuqur namlaydi va darhol salqinlik hissi beradi.",
    ingredients: "Water, Sea Water, Glycerin, Dipropylene Glycol, Niacinamide, Sodium Hyaluronate, Panthenol, Agave Tequilana Leaf Extract, Centella Asiatica Extract.",
    howToUse: "Ertalab va kechqurun tozalangan yuz terisiga surtib, to'liq singdiring."
  },
  {
    id: 29,
    name: "Dr. Althea 345 Relief Serum",
    category: "skincare",
    categoryName: "Yuz parvarishi",
    price: 235000,
    size: "30 ml",
    skinType: "Muammoli, sezgir va aralash teri",
    isBestSeller: true,
    badge: "Yangi",
    image: "assets/images/products/dr-althea-345-serum.jpg",
    gallery: [
      "assets/images/products/dr-althea-345-serum.jpg"
    ],
    description: "345 liniyasining yengil va konsentrlangan zardobi. Niasinamid, sentella va resveratrol yordamida teri rangini tiniqlashtiradi, qizarishlarni kamaytiradi va namlik balansini saqlaydi.",
    ingredients: "Water, Propanediol, Niacinamide, Glycerin, Panthenol, Centella Asiatica Extract, Resveratrol, Adenosine, Sodium Hyaluronate.",
    howToUse: "Tonikdan so'ng 2-3 tomchi zardobni yuzga surtib, krem bilan mustahkamlang."
  },
  {
    id: 30,
    name: "Celimax The Vita-A Retinal Shot Tightening Booster",
    category: "skincare",
    categoryName: "Yuz parvarishi",
    price: 220000,
    size: "15 ml",
    skinType: "Teshikchalari kengaygan va ajinlarga moyil teri",
    isBestSeller: false,
    badge: "Trend",
    image: "assets/images/products/celimax-retinal-shot.jpg",
    gallery: [
      "assets/images/products/celimax-retinal-shot.jpg"
    ],
    description: "0.1% Retinal va A-Shot™ mikro-igna texnologiyasiga ega intensiv tungi buster. Teri elastikligini oshiradi, teshikchalarni toraytiradi va mayda ajinlarni tekislaydi.",
    ingredients: "Water, Butylene Glycol, Glycerin, Caprylic/Capric Triglyceride, Retinal (0.1%), Niacinamide, Panthenol, Hydrolyzed Sponge, Matrixyl 3000, Tocopherol.",
    howToUse: "Faqat kechqurun haftasiga 2-3 marta no'xatdek miqdorda surting. Ertalab albatta SPF50+ ishlating."
  },
  {
    id: 31,
    name: "LAGOM Cellus Mild Moisture Cream",
    category: "skincare",
    categoryName: "Yuz parvarishi",
    price: 265000,
    size: "80 ml",
    skinType: "Quruq va normal teri",
    isBestSeller: false,
    badge: "Top Tanlov",
    image: "assets/images/products/lagom-mild-moisture.jpg",
    gallery: [
      "assets/images/products/lagom-mild-moisture.jpg"
    ],
    description: "AQUALICIA® faol moddasi va jojoba yog'i asosidagi chuqur namlantiruvchi krem. Teri hujayralarining tabiiy namlanish kanallarini faollashtirib, kun bo'yi mayinlik beradi.",
    ingredients: "Water, Glycerin, Butylene Glycol, Hydrogenated Polydecene, Simmondsia Chinensis (Jojoba) Seed Oil, Hydrolyzed Vegetable Protein, Ceramide NP, Centella Asiatica Extract.",
    howToUse: "Ertalab va kechqurun tozalangan yuz va bo'yin terisiga surting."
  },
  {
    id: 32,
    name: "LAGOM Cellup Micro Cleansing Water",
    category: "skincare",
    categoryName: "Yuz parvarishi",
    price: 210000,
    size: "350 ml",
    skinType: "Barcha teri turlariga",
    isBestSeller: false,
    badge: "Yumshoq formula",
    image: "assets/images/products/lagom-cleansing-water.jpg",
    gallery: [
      "assets/images/products/lagom-cleansing-water.jpg"
    ],
    description: "Makiyaj va kundalik kirlarni terini quritmasdan tozalovchi misellyar suv. AQUALICIA® kompleksi teri namligini saqlab qoladi.",
    ingredients: "Water, Dipropylene Glycol, PEG-6 Caprylic/Capric Glycerides, Hydrolyzed Vegetable Protein, Maltodextrin, Sodium Hyaluronate, Centella Asiatica Extract.",
    howToUse: "Paxta diskiga namlab, yuz va ko'z atrofidagi makiyajni mayin artib oling."
  },
  {
    id: 33,
    name: "Rhode Pocket Blush",
    category: "makeup",
    categoryName: "Makiyaj",
    price: 345000,
    size: "5.3 g",
    skinType: "Barcha teri turlariga",
    isBestSeller: true,
    badge: "Trend",
    image: "assets/images/products/rhode-pocket-blush.png",
    gallery: [
      "assets/images/products/rhode-pocket-blush.png"
    ],
    description: "Yonoq va lablar uchun kremli, oson yoyiladigan ixcham rumyana. Peptidlar va tamanu yog'i bilan boyitilgan formulasi terini namlaydi hamda kun bo'yi tabiiy va sog'lom jilo beradi.",
    ingredients: "Diisostearyl Malate, Octyldodecanol, Synthetic Wax, Calophyllum Inophyllum (Tamanu) Seed Oil, Palmitoyl Tripeptide-1, Tocopherol.",
    howToUse: "Yonoqlarning ko'tarilgan qismiga bevosita stik bilan yoki barmoq yordamida surtib, mayin yoying."
  },
  {
    id: 34,
    name: "Kiko Milano 3D Hydra Lipgloss",
    category: "makeup",
    categoryName: "Makiyaj",
    price: 195000,
    size: "6.5 ml",
    skinType: "Barcha teri turlariga",
    isBestSeller: false,
    badge: "Top Tanlov",
    image: "assets/images/products/kiko-3d-hydra-lipgloss.webp",
    gallery: [
      "assets/images/products/kiko-3d-hydra-lipgloss.webp"
    ],
    description: "Lablarga 3D hajm va ko'zgu kabi yaltiroqlik beruvchi mashhur italyan lab bleski. Yopishqoqliksiz yumshoq teksturasi lablarni namlaydi va parvarishlaydi.",
    ingredients: "Polybutene, Octyldodecanol, Silica Dimethyl Silylate, Bidens Pilosa Extract, Elaeis Guineensis Oil, Gossypium Herbaceum Seed Oil, Tocopheryl Acetate.",
    howToUse: "Yumshoq applikator yordamida lab markazidan chetlariga qarab tekis surting."
  },
  {
    id: 36,
    name: "Gucci Flora Gorgeous Gardenia EDP",
    category: "fragrance",
    categoryName: "Atirlar",
    price: 385000,
    size: "10 ml",
    skinType: "Barcha teri turlariga",
    isBestSeller: true,
    badge: "Trend",
    image: "assets/images/products/gucci-flora-gardenia.jpg",
    gallery: [
      "assets/images/products/gucci-flora-gardenia.jpg"
    ],
    description: "Oq gardeniya, quyoshli yasmin, nok guli va jigarrang shakar notalarining quvnoq va nafis uyg'unligi. Bahoriy kayfiyat bag'ishlovchi jozibali gulli parfyum.",
    ingredients: "Alcohol Denat., Parfum/Fragrance, Aqua/Water, Benzyl Salicylate, Hydroxycitronellal, Limonene, Coumarin, Linalool.",
    howToUse: "Bo'yin va bilakdagi puls nuqtalariga yengil purkang."
  },
  {
    id: 37,
    name: "Chanel Chance Eau Tendre EDP",
    category: "fragrance",
    categoryName: "Atirlar",
    price: 395000,
    size: "15 ml",
    skinType: "Barcha teri turlariga",
    isBestSeller: true,
    badge: "Best Seller",
    image: "assets/images/products/chanel-chance-tendre.jpg",
    gallery: [
      "assets/images/products/chanel-chance-tendre.jpg"
    ],
    description: "Greypfrut, behi, yasmin absolyuti va mayin oq mushkning nozik gulli-mevali simfoniyasi. Har kunlik foydalanish uchun nafis va yorqin fransuz atiri.",
    ingredients: "Alcohol, Parfum (Fragrance), Aqua (Water), Linalool, Limonene, Citronellol, Hexyl Cinnamal, Geraniol.",
    howToUse: "Teri yoki kiyimga 15-20 sm masofadan seping."
  },
  {
    id: 38,
    name: "Giorgio Armani My Way Nectar EDP",
    category: "fragrance",
    categoryName: "Atirlar",
    price: 390000,
    size: "15 ml",
    skinType: "Barcha teri turlariga",
    isBestSeller: false,
    badge: "Yangi",
    image: "assets/images/products/armani-my-way-nectar.jpg",
    gallery: [
      "assets/images/products/armani-my-way-nectar.jpg"
    ],
    description: "Shirin nok, bergamot, tuberoza, yasmin va iliq Burbon vanilining mevali-gulli nektari. Zamonaviy va erkin ayollar uchun unutilmas ifor.",
    ingredients: "Alcohol, Parfum / Fragrance, Aqua / Water, Linalool, Benzyl Salicylate, Limonene, Hydroxycitronellal, Citronellol.",
    howToUse: "Bilak, bo'yin va quloq orqasiga purkang."
  },
  {
    id: 39,
    name: "Sevaverek Moscow II (2 x 45 ml to'plam)",
    category: "fragrance",
    categoryName: "Atirlar",
    price: 165000,
    size: "2 x 45 ml",
    skinType: "Uniseks (Erkaklar va ayollar uchun)",
    isBestSeller: false,
    badge: "To'plam",
    image: "assets/images/products/sevaverek-moscow.jpg",
    gallery: [
      "assets/images/products/sevaverek-moscow.jpg"
    ],
    description: "Bergamot, oq gullar, yasmin, qizil atirgul, sandal daraxti va iliq vanil notalarini birlashtirgan mashhur 2 talik 45 ml uniseks atir to'plami.",
    ingredients: "Alcohol Denat., Parfum, Aqua, Limonene, Linalool, Citronellol, Geraniol.",
    howToUse: "Kun davomida toza teriga yoki kiyimga yengil seping."
  },
  {
    id: 40,
    name: "Oriflame Whispers of Me EDP",
    category: "fragrance",
    categoryName: "Atirlar",
    price: 245000,
    size: "50 ml",
    skinType: "Barcha teri turlariga",
    isBestSeller: false,
    badge: "Yangi",
    image: "assets/images/products/oriflame-whispers-of-me.png",
    gallery: [
      "assets/images/products/oriflame-whispers-of-me.png"
    ],
    description: "Nok, qora smorodina, pion, yasmin, ambroksan va mayin mushk notalaridan iborat nozik va jozibador parfyum suvi. Tabiiy teri ifori bilan uyg'unlashadi.",
    ingredients: "Alcohol Denat., Aqua, Parfum, Limonene, Linalool, Hydroxycitronellal, Citronellol, Geraniol.",
    howToUse: "Bo'yin va bilak sohasiga seping, ishqalamang."
  },
  {
    id: 41,
    name: "Dior Addict Lip Maximizer",
    category: "makeup",
    categoryName: "Makiyaj",
    price: 395000,
    size: "6 ml",
    skinType: "Barcha teri turlariga",
    isBestSeller: true,
    badge: "Best Seller",
    image: "assets/images/products/dior-lip-maximizer.jpg",
    gallery: [
      "assets/images/products/dior-lip-maximizer.jpg"
    ],
    description: "Gialuron kislotasi va gilos yog'i bilan boyitilgan afsonaviy lab bleski. Lablarni 24 soat davomida namlaydi, silliqlaydi va darhol tabiiy hajm beradi.",
    ingredients: "Polyglyceryl-2 Triisostearate, Polyglyceryl-2 Isostearate/Dimer Dilinoleate Copolymer, Prunus Avium (Sweet Cherry) Seed Oil, Sodium Hyaluronate, Tocopherol.",
    howToUse: "Yakka o'zini yaltiroq effekt uchun yoki lab bo'yog'i ustidan hajm berish uchun surting."
  },
  {
    id: 42,
    name: "LUXVISAGE Lip Tint Aqua Gel",
    category: "makeup",
    categoryName: "Makiyaj",
    price: 105000,
    size: "4.5 g",
    skinType: "Barcha teri turlariga",
    isBestSeller: false,
    badge: "Trend",
    image: "assets/images/products/luxvisage-lip-tint.webp",
    gallery: [
      "assets/images/products/luxvisage-lip-tint.webp"
    ],
    description: "Gialuron kompleksi bilan boyitilgan yengil suv-gel teksturali chidamli lab tinti. Tez singadi, yopishqoqlik qoldirmaydi va tabiiy mat qoplama beradi.",
    ingredients: "Aqua, Glycerin, Sodium Hyaluronate, Phenoxyethanol, CI 15850, CI 16035, Aroma.",
    howToUse: "Applikator bilan lablarga yupqa qatlam qilib surting. To'qroq rang uchun ikkinchi qatlam qo'shing."
  },
  {
    id: 43,
    name: "Rhode Peptide Lip Tint",
    category: "makeup",
    categoryName: "Makiyaj",
    price: 285000,
    size: "10 ml",
    skinType: "Barcha teri turlariga",
    isBestSeller: true,
    badge: "Best Seller",
    image: "assets/images/products/rhode-peptide-lip-tint.png",
    gallery: [
      "assets/images/products/rhode-peptide-lip-tint.png"
    ],
    description: "Lablarni chuqur namlovchi va shaffof, tabiiy rang beruvchi peptidli tint-balzam. Shi yog'i, kupuasu va babassu moylari quruq lablarni tiklaydi va mayin jilo bag'ishlaydi.",
    ingredients: "Hydrogenated Polyisobutene, Diisostearyl Malate, Butyrospermum Parkii (Shea) Butter, Palmitoyl Tripeptide-1, Orbignya Oleifera (Babassu) Seed Oil.",
    howToUse: "Kunduzgi va tungi parvarish uchun lablarga kerakli miqdorda surting."
  },
  {
    id: 44,
    name: "Kiko Milano Lip Volume",
    category: "makeup",
    categoryName: "Makiyaj",
    price: 185000,
    size: "6.5 ml",
    skinType: "Barcha teri turlariga",
    isBestSeller: false,
    badge: "Top Tanlov",
    image: "assets/images/products/kiko-lip-balm.webp",
    gallery: [
      "assets/images/products/kiko-lip-balm.webp"
    ],
    description: "Kunjut urug'i ekstrakti va gialuron kislotasi asosidagi oziqlantiruvchi lab kremi-balzami. Lablarni yumshatadi, namlaydi va tabiiy hajm effektini beradi.",
    ingredients: "Hydrogenated Polydecene, Polybutene, Sesamum Indicum Seed Extract, Sodium Hyaluronate, Tocopheryl Acetate.",
    howToUse: "Toza lablarga kuniga bir necha marta yoki makiyajdan oldin surting."
  },
  {
    id: 45,
    name: "JUST Make Up Krem Lab Bo'yog'i №530",
    category: "makeup",
    categoryName: "Makiyaj",
    price: 145000,
    size: "4 g",
    skinType: "Barcha teri turlariga",
    isBestSeller: false,
    badge: "Yangi",
    image: "assets/images/products/just-lipstick-530.jpg",
    gallery: [
      "assets/images/products/just-lipstick-530.jpg"
    ],
    description: "Namlantiruvchi va SPF 8 himoyasiga ega kremli-yaltiroq lab bo'yog'i (Ton №530). Bir surtishda to'yingan rang beradi, lablarni oziqlantiradi va chetga chiqib ketmaydi.",
    ingredients: "Ricinus Communis Seed Oil, Octyldodecanol, Cera Alba, Butyrospermum Parkii Butter, Tocopheryl Acetate, CI 77891, CI 15850.",
    howToUse: "Lab markazidan chetlariga qarab tekis surting."
  },
  {
    id: 46,
    name: "Wamiles Face The Lipstick",
    category: "makeup",
    categoryName: "Makiyaj",
    price: 370000,
    size: "2.8 g",
    skinType: "Sezgir va quruq lablar uchun",
    isBestSeller: false,
    badge: "Premium",
    image: "assets/images/products/wamiles-lipstick.jpg",
    gallery: [
      "assets/images/products/wamiles-lipstick.jpg"
    ],
    description: "Yaponiyaning premium parvarishlovchi lab bo'yog'i. Tarkibidagi kokos, jojoba, shi yog'lari, gialuron kislotasi va aminokislotalar lablarni chuqur namlaydi va uzoq vaqt saqlanadi.",
    ingredients: "Squalane, Simmondsia Chinensis Seed Oil, Butyrospermum Parkii Butter, Sodium Hyaluronate, Tocopherol, Mineral Pigments.",
    howToUse: "Toza lablarga yoki lab bazasi ustidan mayin surting."
  },
  {
    id: 47,
    name: "L'Oréal Paris Elvive Glycolic Gloss Shampun",
    category: "haircare",
    categoryName: "Soch parvarishi",
    price: 165000,
    size: "375 ml",
    skinType: "Xira va porloqligini yo'qotgan sochlar",
    isBestSeller: true,
    badge: "Yangi",
    image: "assets/images/products/loreal-glycolic-shampoo.png",
    gallery: [
      "assets/images/products/loreal-glycolic-shampoo.png"
    ],
    description: "Glikolik kislota kompleksi bilan boyitilgan yaltiroqlik beruvchi shampun. Soch tolalarini silliqlaydi, yorug'likni aks ettirish xususiyatini oshiradi va 2 baravar ko'proq jilo beradi.",
    ingredients: "Aqua / Water, Sodium Laureth Sulfate, Glycol Distearate, Glycolic Acid, Cocamidopropyl Betaine, Dimethicone, Guar Hydroxypropyltrimonium Chloride, Parfum.",
    howToUse: "Nam sochlarga surtib ko'pirtiring, bosh terisini mayin massaj qilib iliq suv bilan yuvib tashlang."
  },
  {
    id: 48,
    name: "Mielle Organics Rosemary Mint Soch Moyi",
    category: "haircare",
    categoryName: "Soch parvarishi",
    price: 185000,
    size: "59 ml",
    skinType: "Zaif va to'kiluvchan sochlar",
    isBestSeller: true,
    badge: "Best Seller",
    image: "assets/images/products/mielle-rosemary-oil.jpg",
    gallery: [
      "assets/images/products/mielle-rosemary-oil.jpg"
    ],
    description: "Biotin, rozmarin va yalpiz efir moylari asosidagi mashhur organik bosh terisi va soch moyi. Soch ildizlarini mustahkamlaydi, qalinlashishi va tezroq o'sishiga yordam beradi.",
    ingredients: "Glycine Soja (Soybean) Oil, Ricinus Communis (Castor) Seed Oil, Rosmarinus Officinalis (Rosemary) Leaf Oil, Simmondsia Chinensis (Jojoba) Seed Oil, Mentha Piperita Oil, Biotin.",
    howToUse: "Bosh terisiga pipetka bilan surting va 5 daqiqa massaj qiling. 30-60 daqiqadan so'ng shampun bilan yuving."
  },
  {
    id: 49,
    name: "Luseta Beauty Rosemary Mint Soch Zardobi",
    category: "haircare",
    categoryName: "Soch parvarishi",
    price: 215000,
    size: "100 ml",
    skinType: "Barcha soch va bosh terisi turlariga",
    isBestSeller: false,
    badge: "Trend",
    image: "assets/images/products/luseta-rosemary-serum.jpg",
    gallery: [
      "assets/images/products/luseta-rosemary-serum.jpg"
    ],
    description: "Rozmarin, yalpiz va biotin kompleksi asosidagi yengil soch va bosh terisi zardobi. Bosh terisi qon aylanishini yaxshilaydi, quruqlikni ketkazadi va sochlarga sog'lom hajm beradi.",
    ingredients: "Water, Glycerin, Rosmarinus Officinalis (Rosemary) Leaf Oil, Mentha Piperita (Peppermint) Oil, Biotin, Panthenol, Hydrolyzed Wheat Protein.",
    howToUse: "Nam yoki quruq bosh terisiga bir necha tomchi tomizib, barmoqlar bilan mayin massaj qiling."
  }
];

const STORAGE_KEYS = {
  PRODUCTS: 'malika_cosmetics_products',
  CATALOG_VERSION: 'malika_cosmetics_catalog_version',
  CART: 'malika_cosmetics_cart',
  ORDERS: 'malika_cosmetics_orders'
};

/**
 * Mahsulotlarni LocalStorage dan olish (agar bo'sh yoki eski versiya bo'lsa yangisini yozish)
 */
function getProducts() {
  const storedVersion = localStorage.getItem(STORAGE_KEYS.CATALOG_VERSION);
  const stored = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
  if (!stored || storedVersion !== CATALOG_VERSION) {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(INITIAL_PRODUCTS));
    localStorage.setItem(STORAGE_KEYS.CATALOG_VERSION, CATALOG_VERSION);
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
