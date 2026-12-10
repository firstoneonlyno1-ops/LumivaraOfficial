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
    "gold-260": 27000,
    "gold-530": 54000,
    "gold-1100": 108000,
    "gold-2300": 217000,
    "gold-4700": 434000,
    "gold-9000": 813000,
    "gold-19000": 1627000,
    "gold-40000": 3254000,

    // --- Lumivara Silver ---
    "silver-1m": 17000,
    "silver-5m": 85000,
    "silver-10m": 170000,

    // --- Premium Membership (30 - 365 Hari) ---
    "prem-30": 236000,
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
    "GOLDMURAH": {
      active: true,
      type: "fixed",
      value: 3000,
      minPurchase: 108000
    },
    "SILVERMURAH": {
      active: true,
      type: "fixed",
      value: 4500,
      minPurchase: 170000
    },
    "PACKMURAH": {
      active: true,
      type: "fixed",
      value: 1500,
      minPurchase: 83000
    }
  }
};
