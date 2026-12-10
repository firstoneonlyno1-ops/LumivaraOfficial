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
      number: "62889515401521", // Ganti dengan nomor WhatsApp Anda (format internasional tanpa + atau 0)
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
    "gold-260": 27000,
    "gold-530": 54000,
    "gold-1100": 108000,
    "gold-2300": 217000,
    "gold-4700": 434000,
    "gold-9000": 813000,
    "gold-19000": 1627000,
    "gold-40000": 3254000,

    // Lumivara Silver
    "silver-1m": 17000,
    "silver-5m": 80000,
    "silver-10m": 150000,

    // Premium Membership
    "prem-30": 236000,
    "prem-60": 462000,
    "prem-90": 633000,
    "prem-180": 1113000,
    "prem-365": 1952000,

    // New User & Starter Pack
    "starter-pack": 17000,
    "launch-7": 50000,
    "launch-15": 83000
  },

  // Biaya Admin per Metode Pembayaran (TETAP DALAM RUPIAH / IDR)
  paymentFees: {
    qris: 500,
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
      minPurchase: 80000
    },
    "NEWUSER": {
      active: true,
      type: "percent", // Potongan persentase (10%, maksimal Rp 15.000)
      value: 5,
      maxDiscount: 5400,
      minPurchase: 108000
    }
  }
};
