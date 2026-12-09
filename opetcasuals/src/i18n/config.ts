import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

export const siteConfig = {
  brand: {
    name: "OPETCASUALS",
    logoText: "OPET.CASUALS13",
    whatsappNumber: "6289510504341",
  }
};

const resources = {
  id: {
    translation: {
      home: {
        heroTitle: "Ready Stock",
        heroSubtitle: "Sepatu hype original harga pelajar, sikat sebelum diambil orang!",
        filterAll: "Semua Produk",
        filterFav: "Favorit",
        emptyFav: "Belum ada barang favorit",
        searchEmpty: "Pencarian tidak ditemukan",
        searchEmptyHelp: "Coba kata kunci lain atau hapus filter",
        seeCollection: "Lihat Koleksi",
        available: "Tersedia",
        sold: "Terjual",
        howToOrderTitle: "Pembayaran & COD",
        howToOrderDesc: "Kami melayani pembayaran melalui transfer bank langsung, pemesanan aman via Shopee, atau Cash On Delivery (COD) khusus untuk area Surakarta/Solo. Silakan hubungi admin untuk detail lebih lanjut.",
        demoAdminToast: "Ingin coba kelola produk & tampilan?",
        demoAdminAction: "Buka Admin",
      },
      nav: {
        home: "Beranda",
        wishlist: "Wishlist",
        searchPlaceholder: "Cari (ex: Samba, Dunk Low)...",
        adminMode: "Mode Admin",
        collection: "Koleksi",
        howToOrder: "Pembayaran & COD",
      },
      productCard: {
        soldOutBadge: "TERJUAL",
        sizePrefix: "Size",
        noImageTitle: "Belum Ada Foto",
        errorImageTitle: "Gagal Memuat Foto",
        buyButton: "Beli Sekarang",
        itemNotFound: "Produk Tidak Ditemukan",
        itemDeleted: "Produk ini mungkin sudah dihapus atau tidak ditemukan.",
        itemSoldOut: "Maaf, sepatu ini sudah terjual.",
        unavailableBadge: "TIDAK DITEMUKAN",
      },
      modal: {
        titleTemplate: "Beli {{productName}}",
        subtitle: "Beli via Shopee, atau hubungi admin via WhatsApp untuk tanya-tanya, Transfer Bank, maupun COD.",
        waButton: "Tanya / Beli via WhatsApp",
        shopeeButton: "Beli via Shopee",
        waMessageTemplate: "Halo {{brandName}}, saya mau tanya tentang {{productName}} {{productSize}}. Apakah masih ada?",
        purchaseOptionsTitle: "Pilihan Pembelian",
      },
      settings: {
        title: "Pengaturan",
        darkTheme: "Tema Gelap",
        language: "Bahasa",
        logout: "Keluar CMS",
      },
      admin: {
        login: {
          title: "Opet Casuals CMS",
          subtitle: "Sistem manajemen konten terpadu",
          submit: "Masuk ke Dashboard",
        },
        dashboard: {
          addProduct: "Tambah Produk",
        },
        productEdit: {
          addTitle: "Tambah Produk Baru",
          editTitle: "Edit Produk",
          addSubtitle: "Masukkan detail produk yang ingin ditambahkan",
          editSubtitle: "Ubah informasi teks produk ini",
          nameLabel: "Nama Produk",
          namePlaceholder: "Contoh: Sepatu Adidas Samba OG White Black",
          sizeLabel: "Ukuran (Opsional)",
          sizePlaceholder: "Contoh: 42.5 / 9 US",
          statusLabel: "Status Ketersediaan",
          statusAvailable: "Tersedia",
          statusSoldOut: "Terjual",
          shopeeLabel: "Link Shopee (Opsional)",
          shopeePlaceholder: "Contoh: https://shopee.co.id/...",
          waLabel: "Nomor WhatsApp Pembelian (Opsional)",
          waHelp: "Gunakan nomor ini jika ingin menggunakan kontak yang berbeda dari toko.",
          waPlaceholder: "Contoh: 6281234567890 (Gunakan 62)",
          plusLabel: "Kelebihan (Plus)",
          tagHelp: "Ketik koma (,) untuk memisahkan tag.",
          tagPlaceholder: "Ketik lalu tekan koma...",
          minusLabel: "Kekurangan (Minus)",
          addButton: "Tambahkan Produk",
          saveButton: "Simpan Perubahan",
          deleteButton: "Hapus Produk",
          deleteConfirmTitle: "Hapus Produk?",
          deleteConfirm: "Apakah Anda yakin ingin menghapus produk ini?",
          cancelButton: "Batal",
          addImage: "Tambah Gambar",
          imagesLabel: "Foto Produk",
          uploading: "Mengunggah...",
        }
      },
      api: {
        error: {
          rateLimit: "Terlalu banyak permintaan, harap tunggu sebentar.",
          notFound: "Data atau halaman yang dicari tidak ditemukan.",
          loginPassword: "Password salah.",
          loginServer: "Gagal login, sedang ada gangguan pada sistem.",
          authSession: "Sesi Anda habis, silakan login kembali.",
          saveCmsServer: "Gagal menyimpan pengaturan, sedang ada gangguan.",
          fetchCmsServer: "Gagal memuat data dari server.",
          uploadFormat: "Format gambar tidak valid atau ukurannya terlalu besar.",
          uploadNoFile: "Tidak ada gambar yang diunggah.",
          uploadTooLarge: "Ukuran gambar masih terlalu besar setelah dikompresi.",
          uploadServer: "Gagal mengupload gambar.",
          authError: "Sesi tidak valid, silakan login kembali.",
          serverError: "Sistem sedang gangguan, mohon coba beberapa saat lagi.",
          badRequest: "Permintaan gagal, ada data yang tidak sesuai.",
          unknown: "Terjadi kesalahan yang tidak terduga.",
          network: "Koneksi terputus, mohon periksa jaringan internet Anda."
        },
        success: {
          login: "Berhasil login.",
          saveCms: "Berhasil menyimpan pengaturan.",
          fetchCms: "Berhasil memuat data.",
          upload: "Berhasil mengupload gambar.",
          generic: "Permintaan berhasil diproses.",
          saveProduct: "Data produk berhasil disimpan!",
          addProduct: "Produk baru berhasil ditambahkan!"
        }
      }
    }
  },
  en: {
    translation: {
      home: {
        heroTitle: "Ready Stock",
        heroSubtitle: "Original hype sneakers at student prices, grab them before they're gone!",
        filterAll: "All Products",
        filterFav: "Favorites",
        emptyFav: "No favorite items yet",
        searchEmpty: "No search results found",
        searchEmptyHelp: "Try different keywords or clear filters",
        seeCollection: "See Collection",
        available: "Available",
        sold: "Sold",
        howToOrderTitle: "Payment & COD",
        howToOrderDesc: "We accept direct bank transfers, secure orders via Shopee, or Cash On Delivery (COD) specifically for the Surakarta/Solo area. Please contact our admin for more details.",
        demoAdminToast: "Want to try managing products & settings?",
        demoAdminAction: "Open Admin",
      },
      nav: {
        home: "Home",
        wishlist: "Wishlist",
        searchPlaceholder: "Search (ex: Samba, Dunk Low)...",
        adminMode: "Admin Mode",
        collection: "Collection",
        howToOrder: "Payment & COD",
      },
      productCard: {
        soldOutBadge: "SOLD",
        sizePrefix: "Size",
        noImageTitle: "No Photo Available",
        errorImageTitle: "Failed to Load Image",
        buyButton: "Buy Now",
        itemNotFound: "Item Not Found",
        itemDeleted: "This product might have been deleted or is not found.",
        itemSoldOut: "Sorry, this pair is already sold.",
        unavailableBadge: "NOT FOUND",
      },
      modal: {
        titleTemplate: "Buy {{productName}}",
        subtitle: "Buy via Shopee, or contact admin via WhatsApp for inquiries, Bank Transfer, or COD.",
        waButton: "Inquire / Buy via WhatsApp",
        shopeeButton: "Buy via Shopee",
        waMessageTemplate: "Hello {{brandName}}, I would like to ask about {{productName}} {{productSize}}. Is it still available?",
        purchaseOptionsTitle: "Purchase Options",
      },
      settings: {
        title: "Settings",
        darkTheme: "Dark Theme",
        language: "Language",
        logout: "Logout CMS",
      },
      admin: {
        login: {
          title: "Opet Casuals CMS",
          subtitle: "Integrated content management system",
          submit: "Login to Dashboard",
        },
        dashboard: {
          addProduct: "Add Product",
        },
        productEdit: {
          addTitle: "Add New Product",
          editTitle: "Edit Product",
          addSubtitle: "Enter the details of the product to add",
          editSubtitle: "Change this product's text information",
          nameLabel: "Product Name",
          namePlaceholder: "Example: Adidas Samba OG White Black",
          sizeLabel: "Size (Optional)",
          sizePlaceholder: "Example: 42.5 / 9 US",
          statusLabel: "Availability Status",
          statusAvailable: "Available",
          statusSoldOut: "Sold Out",
          shopeeLabel: "Shopee Link (Optional)",
          shopeePlaceholder: "Example: https://shopee.co.id/...",
          waLabel: "Purchase WhatsApp Number (Optional)",
          waHelp: "Use this number if you want to use a different contact from the store.",
          waPlaceholder: "Example: 6281234567890 (Use 62)",
          plusLabel: "Pros (Plus)",
          tagHelp: "Type comma (,) to separate tags.",
          tagPlaceholder: "Type and press comma...",
          minusLabel: "Cons (Minus)",
          addButton: "Add Product",
          saveButton: "Save Changes",
          deleteButton: "Delete Product",
          deleteConfirmTitle: "Delete Product?",
          deleteConfirm: "Are you sure you want to delete this product?",
          cancelButton: "Cancel",
          addImage: "Add Image",
          imagesLabel: "Product Photos",
          uploading: "Uploading...",
        }
      },
      api: {
        error: {
          rateLimit: "Too many requests, please wait a moment.",
          notFound: "The requested data or page could not be found.",
          loginPassword: "Incorrect password.",
          loginServer: "Login failed, system is experiencing issues.",
          authSession: "Your session has expired, please login again.",
          saveCmsServer: "Failed to save settings due to system issues.",
          fetchCmsServer: "Failed to load data from server.",
          uploadFormat: "Invalid image format or size is too large.",
          uploadNoFile: "No image was uploaded.",
          uploadTooLarge: "Image size is still too large after compression.",
          uploadServer: "Failed to upload image.",
          authError: "Invalid session, please login again.",
          serverError: "System is experiencing issues, please try again later.",
          badRequest: "Request failed, some data is invalid.",
          unknown: "An unexpected error occurred.",
          network: "Connection lost, please check your internet connection."
        },
        success: {
          login: "Login successful.",
          saveCms: "Settings saved successfully.",
          fetchCms: "Data loaded successfully.",
          upload: "Image uploaded successfully.",
          generic: "Request processed successfully.",
          saveProduct: "Product data saved successfully!",
          addProduct: "New product added successfully!"
        }
      }
    }
  }
};

const LANGUAGE_KEY = 'opet-language';
const savedLanguage = localStorage.getItem(LANGUAGE_KEY);

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: savedLanguage === 'en' || savedLanguage === 'id' ? savedLanguage : "en",
    fallbackLng: "en",
    interpolation: {
      escapeValue: false // react already safes from xss
    }
  });

i18n.on('languageChanged', (lng) => {
  localStorage.setItem(LANGUAGE_KEY, lng);
});

export default i18n;
