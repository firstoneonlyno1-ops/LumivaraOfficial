/**
 * KONFIGURASI TOKO — LUMIVARA TOP-UP (lumivaraonline.shop)
 * Semua pengaturan harga dasar tetap menggunakan RUPIAH (IDR) agar mudah dikelola.
 * Sistem akan otomatis mengonversi ke mata uang pilihan pembeli berdasarkan nilai tukar (rateFromIdr).
 */
window.STORE_CONFIG = {
  storeName: "LUMIVARA TOP-UP",
  tagline: "Classic 2D Pixel-Art Fantasy MMORPG Top-Up",

  // Pengaturan Kontak Admin (WhatsApp & Telegram)
  contacts: {
    whatsapp: {
      enabled: true,
      number: "6289515401521", // Ganti dengan nomor WhatsApp Anda (format internasional tanpa + atau 0)
      labelId: "Lanjut via WhatsApp",
      labelEn: "Continue via WhatsApp"
    },
    telegram: {
      enabled: true,
      username: "lumivaraonline", // Ganti dengan username Telegram Anda (tanpa @)
      labelId: "Lanjut via Telegram",
      labelEn: "Continue via Telegram"
    }
  },

  // Pengaturan Mata Uang & Kurs Konversi dari IDR (1 unit mata uang asing = berapa Rupiah)
  defaultCurrency: "IDR",
  currencies: {
    IDR: { symbol: "Rp", name: "Indonesian Rupiah", rateFromIdr: 1, decimals: 0 },
    USD: { symbol: "$", name: "US Dollar", rateFromIdr: 16200, decimals: 2 },
    SGD: { symbol: "S$", name: "Singapore Dollar", rateFromIdr: 12000, decimals: 2 },
    MYR: { symbol: "RM", name: "Malaysian Ringgit", rateFromIdr: 3650, decimals: 2 },
    EUR: { symbol: "€", name: "Euro", rateFromIdr: 17500, decimals: 2 },
    AUD: { symbol: "A$", name: "Australian Dollar", rateFromIdr: 10500, decimals: 2 },
    PHP: { symbol: "₱", name: "Philippine Peso", rateFromIdr: 280, decimals: 2 },
    THB: { symbol: "฿", name: "Thai Baht", rateFromIdr: 470, decimals: 2 }
  },

  // Daftar Harga Paket (TETAP DALAM RUPIAH / IDR)
  prices: {
    // Lumivara Gold
    "gold-260": 28200,
    "gold-530": 56400,
    "gold-1100": 112800,
    "gold-2300": 225600,
    "gold-4700": 451200,
    "gold-9000": 846000,
    "gold-19000": 1692000,
    "gold-40000": 3384000,

    // Lumivara Silver
    "silver-1m": 15100,
    "silver-5m": 75300,
    "silver-10m": 150600,

    // Premium Membership
    "prem-30": 271200,
    "prem-60": 542300,
    "prem-90": 759200,
    "prem-180": 1410000,
    "prem-365": 2603100,

    // New User & Starter Pack
    "starter-pack": 24900,
    "launch-7": 74800,
    "launch-15": 124700
  },

  // Biaya Admin per Metode Pembayaran (TETAP DALAM RUPIAH / IDR)
  paymentFees: {
    qris: 0,
    ewallet: 1500,
    va: 3500,
    minimarket: 2500,
    paypal_intl: 5000
  },

  // Pengaturan Kode Promo (TETAP DALAM RUPIAH / IDR)
  promos: {
    "LUMIVARA": {
      active: true,
      type: "fixed", // Potongan nominal tetap (Rp 3.000)
      value: 3000,
      minPurchase: 74800
    },
    "NEWUSER": {
      active: true,
      type: "percent", // Potongan persentase (10%, maksimal Rp 15.000)
      value: 5,
      maxDiscount: 6235,
      minPurchase: 124700
    }
  }
};
