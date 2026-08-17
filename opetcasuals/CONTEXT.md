# Konteks Proyek: OpetCasuals Web Demo

## 1. Profil Klien & Bisnis
- **Skala Bisnis**: Reseller sekala kecil (berusia di bawah 20 tahun).
- **Fokus Produk**: Mayoritas menjual sepatu (sneakers/kasual), diselingi pakaian (kaos, celana, dll).
- **Posisi Website**: Sebagai **Katalog Sekunder & Etalase Premium**. Ujung tombak penjualan tetap berada di **WhatsApp (WA)** dan **Shopee**.
- **Infrastruktur Pembayaran**: **TANPA Payment Gateway**. Konversi akhir murni dialihkan (di-redirect) ke WA atau Shopee.
- **Manajemen Konten**: Membutuhkan sistem CMS (di masa depan) agar klien bisa *upload* stok sepatu/baju sendiri dari HP/Laptop.

## 2. Poin Nyeri Pelanggan (Customer Pain Points)
Berdasarkan data klien, *customer* sangat sering menanyakan 4 hal spesifik secara berulang:
1. **Harga**
2. **Ukuran (Size)**
3. **Minus (Kondisi cacat/bekas)**
4. **Kelengkapan (Box, tag, tali sepatu cadangan, dll)**

---

## 3. Rencana Fitur Utama (Berdasarkan Konteks)

Untuk mengatasi permasalahan di atas dan menjadikan web ini sangat fungsional bagi sang Klien, berikut rancangan fiturnya:

### A. Tampilan Kartu Produk "Anti-Tanya"
Di halaman katalog, kartu (*card*) setiap sepatu tidak hanya menampilkan foto dan harga, tapi langsung memiliki *badge* UI yang jelas untuk **Ukuran** dan **Tingkat Kondisi** (Misal: *Condition 9/10*).

### B. Halaman Detail Produk yang Transparan
Saat produk diklik, layar akan terbagi elegan (menggunakan *layout* Shadcn):
- **Visual**: Galeri foto yang bisa di-*zoom*. Harus ada slot foto khusus untuk memperlihatkan **Minus**.
- **Informasi 4 Pilar Utama**: Kotak informasi raksasa (*Bento Box*) yang menyoroti: Harga, Ukuran, Minus, dan Kelengkapan secara gamblang sebelum tombol beli.

### C. Smart WhatsApp Routing (CTA)
Tombol utama bukan "Add to Cart", melainkan **"Tanya / Beli via WhatsApp"**. 
Tombol ini menggunakan fitur *URL Encoding* agar saat ditekan, *customer* otomatis dialihkan ke aplikasi WA dengan *template* pesan yang sudah terisi:
> *"Halo OpetCasuals, saya tertarik dengan sepatu [Nama Sepatu] ukuran [Size] seharga [Harga]. Apakah masih tersedia?"*

### D. Shopee Fallback Button
Tombol sekunder **"Checkout via Shopee"** bagi pembeli yang memburu promo gratis ongkir atau metode pembayaran pihak ketiga (SPayLater, dll). Ini menghindari kebutuhan *payment gateway* di dalam website kita.

### E. Etalase Terjual (Sold Archive)
Fitur kecil namun sangat penting untuk *reseller*. Menampilkan barang-barang keren yang *sudah laku* untuk membangun kredibilitas (Trust) dan menciptakan efek FOMO (*Fear of Missing Out*) pada *customer* yang datang.
