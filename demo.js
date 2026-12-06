// Namuna katalog (API_URL bo'sh bo'lganda). Narxlari ma'lum 4 ta mahsulot haqiqiy;
// "Tez kunda" turganlari faqat bo'lim ko'rinishi uchun — narxi yo'q, buyurtma qilib bo'lmaydi.
// Haqiqiy katalog Google Sheet'dan keladi (QOLLANMA.md).
window.DEMO_CATALOG = {
  banners: [
    { image: "", title: "Kidilo M9F kalyaska", text: "Yengil va yig'ma — 890 000 so'm", category: "Kalyaskalar" },
  ],
  settings: { phone: "", delivery_note: "Yetkazib berish narxi operator bilan kelishiladi" },
  products: [
    { id: "kidilo-m9f", name: "Kidilo M9F kalyaska", category: "Kalyaskalar", price: 890000, old_price: 0, image: "", description: "Yengil, yig'ma kalyaska.", available: true, popular: true },
    { id: "lyulka-e04d", name: "Lyulka E04D", category: "Lyulkalar", price: 500000, old_price: 0, image: "", description: "Chaqaloq uchun tebranadigan lyulka.", available: true, popular: true },
    { id: "chomiltirish-silikon", name: "Silikon cho'miltirish to'plami", category: "Cho'miltirish", price: 290000, old_price: 0, image: "", description: "Yig'ma silikon vanna to'plami.", available: true, popular: true },
    { id: "xodunok", name: "Xodunok", category: "Xodunoklar", price: 180000, old_price: 0, image: "", description: "Bola yurishni o'rganishi uchun xodunok.", available: true, popular: false },
    { id: "oyinchoq-namuna", name: "O'yinchoq to'plamlari", category: "O'yinchoqlar", price: 0, old_price: 0, image: "", description: "Tez kunda.", available: false, popular: false },
    { id: "lego-namuna", name: "Lego konstruktorlari", category: "Lego", price: 0, old_price: 0, image: "", description: "Tez kunda.", available: false, popular: false },
    { id: "mashina-namuna", name: "Pultli mashinalar", category: "Mashinalar", price: 0, old_price: 0, image: "", description: "Tez kunda.", available: false, popular: false },
  ],
};
