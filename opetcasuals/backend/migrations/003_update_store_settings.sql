-- Inisialisasi data default untuk store_settings
-- Memasukkan json data secara langsung untuk pengaturan toko (Hero section & WhatsApp)

UPDATE store_settings SET data = '{
  "whatsapp": "6289510504341",
  "id": {
    "heroTitle": "Ready Stock",
    "heroSubtitle": "Sepatu hype original harga pelajar, sikat sebelum diambil orang!",
    "purchaseOptionsText": "Tertarik dengan sepatu ini? Silakan pilih metode pembelian di bawah ini:",
    "waMessageText": "Halo {{brandName}}, saya mau tanya tentang {{productName}} {{productSize}}. Apakah masih ada?"
  },
  "en": {
    "heroTitle": "Ready Stock",
    "heroSubtitle": "Original hype sneakers at student prices, grab them before they''re gone!",
    "purchaseOptionsText": "Interested in this shoe? Please choose a purchase method below:",
    "waMessageText": "Hello {{brandName}}, I want to ask about {{productName}} {{productSize}}. Is it still available?"
  }
}' WHERE id = 1;
