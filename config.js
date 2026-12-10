window.STORE_CONFIG = {
  // 1. IDENTITAS TOKO
  storeName: "LUMIVARA TOP-UP",
  tagline: "Classic 2D Pixel-Art Fantasy MMORPG Top-Up",

  // 2. KONTAK ADMIN TUJUAN CHECKOUT (Hanya WhatsApp & Telegram)
  contacts: {
    whatsapp: {
      enabled: true,
      number: "6289650310918", // Ganti dengan nomor WA admin Anda (awalan 62, tanpa + atau spasi)
      label: "Lanjut via WhatsApp"
    },
    telegram: {
      enabled: true,
      username: "lumivaraonline", // Ganti dengan username Telegram admin Anda (tanpa @)
      label: "Lanjut via Telegram"
    }
  },

  // 3. DAFTAR HARGA PAKET (Dalam Rupiah, angka saja tanpa titik)
  // Harga default berbasis konversi THB resmi Lumivara Online -> IDR + tarif Silver
  prices: {
    // --- Lumivara Gold ---
    "gold-260": 28000,
    "gold-530": 55000,
    "gold-1100": 109000,
    "gold-2300": 218000,
    "gold-4700": 435000,
    "gold-9000": 814000,
    "gold-19000": 1628000,
    "gold-40000": 3255000,

    // --- Lumivara Silver ---
    "silver-1m": 17000,
    "silver-5m": 80000,
    "silver-10m": 150000,

    // --- Premium Membership (30 - 365 Hari) ---
    "prem-30": 245000,
    "prem-60": 462000,
    "prem-90": 633000,
    "prem-180": 1113000,
    "prem-365": 1952000,

    // --- New User & Starter Pack (Hanya 3 Paket) ---
    "starter-pack": 17000,
    "launch-7": 50000,
    "launch-15": 83000
  },

  // 4. BIAYA ADMIN METODE PEMBAYARAN (Dalam Rupiah)
  paymentFees: {
    qris: 1000,
    ewallet: 3000,
    va: 3000,
    minimarket: 5000
  },

  // 5. KODE PROMO AKTIF
  promos: {
    "LUMIVARA": {
      active: true,
      type: "fixed",
      value: 3000,
      minPurchase: 109000
    },
   "NEWUSER": {
      active: true,
      type: "percent",
      value: 5,
      maxDiscount: 7500,
      minPurchase: 150000
    }
  }
};
