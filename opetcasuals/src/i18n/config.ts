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
      },
      nav: {
        home: "Beranda",
        wishlist: "Wishlist",
        searchPlaceholder: "Cari (ex: Samba, Dunk Low)...",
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
      },
      settings: {
        title: "Pengaturan",
        darkTheme: "Tema Gelap",
        language: "Bahasa",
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
        emptyFav: "No favorites yet",
      },
      nav: {
        home: "Home",
        wishlist: "Wishlist",
        searchPlaceholder: "Search (ex: Samba, Dunk Low)...",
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
        waMessageTemplate: "Hello {{brandName}}, I want to ask about {{productName}} {{productSize}}. Is it still available?",
      },
      settings: {
        title: "Settings",
        darkTheme: "Dark Theme",
        language: "Language",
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
          uploadFormat: "Invalid image format or size too large.",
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

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "id", // default language
    fallbackLng: "en",
    interpolation: {
      escapeValue: false // react already safes from xss
    }
  });

export default i18n;
