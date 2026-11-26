# Dizayn Konteksti (`dizayn-context.md`)

## 1. Umumiy Vizual Konsepsiya va Falsafa
- **Uslub:** Apple uslubidagi qat'iy minimalizm va zamonaviy estetik kosmetika butigi uyg'unligi (Glossier, Rhode, Aesop ilhomi).
- **Maqsad:** Foydalanuvchi (ayollar) saytga kirgan ilk soniyadanoq premium, ishonchli va ko'zni charchatmaydigan muhitni his qilishi kerak.
- **Asosiy tamoyil:** "Kamroq bezak — ko'proq mazmun". Keng bo'shliqlar (*whitespace*), nafis tipografika va yuqori sifatli mahsulot rasmlari asosiy o'rinda turadi.

## 2. Qat'iy Taqiqlar (Anti-Patterns)
Dizayn arzon yoki shablon ko'rinib qolmasligi uchun quyidagilar **qat'iyan man etiladi**:
- Miltillovchi/pulsatsiya qiluvchi neon nuqtalar yoki ortiqcha animatsiyalar.
- Standart rang-barang emojilar (ulardan faqat Telegram xabarlarida yoki kerak bo'lganda minimal foydalanish mumkin, veb-interfeysda esa faqat toza chiziqli SVG ikonkalar ishlatiladi).
- Og'ir "AI-uslubidagi" gradientlar va murakkab *glassmorphism* effektlari.
- Baqiroq qizil/sariq chegirma yorliqlari, teskari sanoq taymerlari (*Flash Deals* taymerlari) va doimiy ochiq turuvchi o'ng yon panel savatchasi.

## 3. Ranglar Palitrasi (Color System)
Ko'zni charchatmaydigan, iliq va nafis 4 rangli tizim:

| Vazifasi | Rang nomi | HEX kodi | Izoh |
| :--- | :--- | :--- | :--- |
| **Asosiy fon (80%)** | Sof oq / Sutrang | `#FFFFFF` / `#FAF8F6` | Asosiy sahifa foni, mahsulotlar "havoda suzib turgandek" ko'rinishi uchun. |
| **Ikkinchi fon (15%)** | Mayin qaymoq-pushti | `#F4EFEA` / `#F7F3F2` | Mahsulot kartochkalari orqasi va ajratilgan bloklar uchun. |
| **Asosiy matn** | Chuqur ko'mir-kulrang | `#1D1D1F` | Qop-qora o'rniga o'qishga yumshoq to'q rang. |
| **Ikkinchi matn** | O'rtacha kulrang | `#6E6E73` | Kategoriya, hajm (ml/gr) va yordamchi izohlar uchun. |
| **Urg'u rangi (5%)** | Terakota / To'q shokolad | `#B76E79` / `#3E2723` | Asosiy harakat tugmalari (*Savatchaga*, *Buyurtma berish*) uchun. |
| **Chegaralar (Border)** | Juda och kulrang | `#E5E5EA` | Ingichka (1px) ajratuvchi chiziqlar uchun. |

## 4. Tipografika (Typography)
- **Sarlavhalar (Headings & Brand Logo):** *Playfair Display* yoki *Cormorant Garamond* (Serif). Jurnal muqovalaridagi kabi ingichka, nafis va hashamatli ko'rinish beradi.
- **Asosiy matn va UI elementlar:** *Inter* yoki *Plus Jakarta Sans* (Sans-Serif). Narxlar, ta'riflar va tugmalar o'ta tiniq va zamonaviy o'qilishi uchun.
- **Shrift o'lchamlari (Scale):**
  - Hero sarlavha: `40px – 56px` (Mobil: `32px`)
  - Bo'lim sarlavhalari: `28px – 32px` (Mobil: `24px`)
  - Mahsulot nomi (kartochkada): `16px`
  - Asosiy matn: `15px – 16px`
  - Kichik yorliqlar (kategoriya, hajm): `12px – 13px`

## 5. Komponentlar Dizayni

### A. Header (Tepa menyu)
- Balandligi: `72px`, foni shaffof yoki `#FAF8F6`, pastida `1px solid #E5E5EA` chiziq.
- **Chapda:** Brend logotipi (Serif shriftda).
- **O'rtada:** Faqat 3 ta havola: *Bosh sahifa*, *Katalog*, *Biz haqimizda*.
- **O'ngda:** Qidiruv ikonkasi (bosilganda tepadan silliq qidiruv paneli ochiladi) va Savatcha ikonkasi (ichida mahsulot soni ko'rsatilgan kichik doira bilan).

### B. Mahsulot Kartochkasi (Product Card)
Minimalist, ortiqcha yozuvlarsiz:
- **Rasm bloki:** `4:5` nisbatda, foni `#F4EFEA`, burchaklari yumshoq (`border-radius: 12px`). Sichqoncha borganda rasm `0.4s` ichida `scale(1.04)` ga silliq kattalashadi.
- **Ma'lumot bloki:**
  1. Kichik kulrang matn: Kategoriya va hajmi (masalan: *Yuz parvarishi • 30 ml*).
  2. Asosiy nom: Mahsulot nomi (`#1D1D1F`, 1-2 qator).
  3. Pastki qator: Chapda narxi (`185 000 so'm`), o'ngda ixcham dumaloq `+` yoki *"Savatchaga"* tugmasi.

### C. Slide-Over Savatcha (Yon oyna)
- Alohida sahifa emas, o'ng tomondan `400px` kenglikda (mobilda `100%`) silliq chiqadigan panel. Orqa fon biroz xiralashadi (`rgba(0,0,0,0.3)`).
- Ichida: Mahsulot rasmi, nomi, sonini o'zgartirish (`- 1 +`), o'chirish tugmasi, umumiy summa va to'liq kenglikdagi *"Buyurtma berish"* tugmasi.

## 6. Responsivlik (Mobile-First yondashuv)
- **Kompyuter (Desktop > 1024px):** Katalogda 1 qatorda 4 ta mahsulot, keng bo'shliqlar (`gap: 24px`).
- **Planshet (768px – 1024px):** 1 qatorda 3 ta mahsulot.
- **Telefon (< 768px):** 1 qatorda 2 ta mahsulot (`gap: 12px`), menyu ixcham gamburger ikonkaga yig'iladi, barcha tugmalar barmoq bilan bosishga qulay (`min-height: 44px`).
