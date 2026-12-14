window.STORE_CONFIG = {
  storeName: "LUMIVARA TOP-UP",
  tagline: "Classic 2D Pixel-Art Fantasy MMORPG Top-Up",
  defaultCurrency: "IDR",

  // Pengaturan Live Sync Google Sheet (Publikasikan Sheet sebagai CSV: File -> Bagikan -> Publikasikan ke web -> CSV)
  googleSheetSync: {
    enabled: true, // Ubah menjadi true setelah memasukkan URL CSV Google Sheet Anda
    csvUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vS7d6xYug7GDXFrNp9_J5npklt162pyor4b2pr5BEeAjNT93_uoOeOzLZliwl5rKV72EdUWOQ7VV8rs/pub?gid=1698260452&single=true&output=csv",     // Tempel link https://docs.google.com/spreadsheets/d/e/.../pub?output=csv di sini
    refreshIntervalSeconds: 15 // Otomatis perbarui harga/kurs setiap 60 detik
  },

  // Daftar Transaksi Asli Terbaru (Isi manual dari riwayat WA/Telegram Anda agar tampil di Live Ticker)
  // Kosongkan [] jika hanya ingin menampilkan pesanan asli dari browser pengunjung
  recentOrders: [
    
    // Contoh format (hapus tanda // di depan jika ingin mengaktifkan):
    // { account: "ArthurPendragon", region: "SEA", itemName: "1.100 Gold", paymentName: "QRIS", timeLabel: "Hari ini" },
],
    
  // Pengaturan Popup Notifikasi Saat Website Dibuka
  welcomePopup: {
    enabled: true,
    badgeId: "PENGUMUMAN RESMI",
    badgeEn: "OFFICIAL ANNOUNCEMENT",
    titleId: "Selamat Datang di Lumivara Top-Up!",
    titleEn: "Welcome to Lumivara Top-Up!",
    messageId: "Top-Up Lumivara Gold, Silver, Premium Membership & Starter Pack 100% Legal tanpa login akun. Gunakan kode voucher LUMIVARA atau NEWUSER untuk potongan harga langsung!",
    messageEn: "100% Legal Top-Up for Lumivara Gold, Silver, Premium Membership & Starter Packs with zero account login. Use promo code LUMIVARA or NEWUSER for an instant discount!",
    promoCode: "NEWUSER",
    buttonId: "Mulai Top-Up Sekarang",
    buttonEn: "Start Top-Up Now"
  },

  // Pengaturan Kontak Admin (WhatsApp & Telegram)
  contacts: {
    whatsapp: {
      enabled: true,
      number: "6288211707878",
      labelId: "Lanjut via WhatsApp",
      labelEn: "Continue via WhatsApp"
    },
    telegram: {
      enabled: true,
      username: "lumivaraonline",
      labelId: "Lanjut via Telegram",
      labelEn: "Continue via Telegram"
    }
  },

  // Pengaturan Kurs & Mata Uang Global (Basis: Rupiah / IDR)
  currencies: {
    IDR: { symbol: "Rp", name: "Indonesian Rupiah", rateFromIdr: 1, decimals: 0 },
    USD: { symbol: "$", name: "US Dollar", rateFromIdr: 16200, decimals: 2 },
    SGD: { symbol: "S$", name: "Singapore Dollar", rateFromIdr: 12000, decimals: 2 },
    MYR: { symbol: "RM", name: "Malaysian Ringgit", rateFromIdr: 3650, decimals: 2 },
    EUR: { symbol: "€", name: "Euro", rateFromIdr: 17500, decimals: 2 },
    AUD: { symbol: "A$", name: "Australian Dollar", rateFromIdr: 10500, decimals: 2 },
    PHP: { symbol: "₱", name: "Philippine Peso", rateFromIdr: 280, decimals: 2 },
    THB: { symbol: "฿", name: "Thai Baht", rateFromIdr: 540, decimals: 2 } // <-- Ubah 470 sesuai kurs THB ke IDR
  },

  // Kalkulasi Harga Otomatis (Kurs Resmi 260 Gold = 50 THB + Gold Exchange + Margin 25%)
  goldExchange: {
    enabled: true,
    officialGold260Thb: 50,
    silverPerGold: 12000, // <-- Cukup ganti angka ini saat kurs Silver per 1 Gold berubah
    marginPercent: 20,   // <-- Margin keuntungan Anda (25%)
    roundToNearest: 100, // Pembulatan harga ke atas per Rp 100
    goldEquivalent: {
      "gold-260": 260,
      "gold-530": 520,
      "gold-1100": 1040,
      "gold-2300": 2080,
      "gold-4700": 4160,
      "gold-9000": 7800,
      "gold-19000": 15600,
      "gold-40000": 31200,
      "prem-30": 2500,
      "prem-60": 5000,
      "prem-90": 7000,
      "prem-180": 13000,
      "prem-365": 24000,
      "starter-pack": 230,
      "launch-7": 690,
      "launch-15": 1150
    },
    silverAmount: {
      "silver-1m": 1000000,
      "silver-5m": 5000000,
      "silver-10m": 10000000
    }
  },

  // Harga Cadangan (Dipakai jika goldExchange.enabled diubah menjadi false)
  prices: {
    "gold-260": 29400,
    "gold-530": 58800,
    "gold-1100": 117500,
    "gold-2300": 235000,
    "gold-4700": 470000,
    "gold-9000": 881300,
    "gold-19000": 1762500,
    "gold-40000": 3525000,
    "silver-1m": 13300,
    "silver-5m": 66500,
    "silver-10m": 132900,
    "prem-30": 282500,
    "prem-60": 565000,
    "prem-90": 790900,
    "prem-180": 1468800,
    "prem-365": 2711600,
    "starter-pack": 26000,
    "launch-7": 78000,
    "launch-15": 129900
  },

  // Biaya Admin Metode Pembayaran (dalam Rupiah)
  paymentFees: {
    qris: 0,
    ewallet: 1500,
    va: 3500,
    minimarket: 2500,
    paypal_intl: 5000
  },

  // Kode Promo & Diskon
  promos: {
    "LUMIVARA": { active: true, type: "fixed", value: 3000, minPurchase: 78000 },
    "NEWUSER": { active: true, type: "percent", value: 5, maxDiscount: 1000000, minPurchase: 129900 }
  }
};
