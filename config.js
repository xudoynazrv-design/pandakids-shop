// Panda Kids do'koni sozlamalari.
// API_URL — Google Apps Script "Web app" manzili (.../exec). Bo'sh bo'lsa ilova
// namuna (demo) rejimida ishlaydi: katalog demo.js dan, buyurtma hech qayerga ketmaydi.
window.SHOP_CONFIG = {
  // Tez katalog (Cloudflare Worker). Bo'sh bo'lsa to'g'ridan-to'g'ri API_URL ishlatiladi.
  CATALOG_URL: "https://pandakids.pandakids-worker.workers.dev/catalog",
  API_URL: "https://script.google.com/macros/s/AKfycbzOwjQR46WNBHK7P9soUez6iJzwE_DEeEtb2H_4JaQ4A7Bsi95rcw9IY8QiEFuzfVLNkQ/exec",
  SHOP_NAME: "Panda Kids",
  PHONE: "",            // masalan "+998 90 123 45 67" — bo'sh bo'lsa ko'rsatilmaydi
  DELIVERY_NOTE: "Yetkazib berish narxi operator bilan kelishiladi",
};
