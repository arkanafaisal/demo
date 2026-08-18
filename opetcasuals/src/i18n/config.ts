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
        heroTitle: "Ready Stock.",
        heroSubtitle: "Sepatu hype original harga pelajar, sikat sebelum diambil orang!",
        filterAll: "Semua Produk",
        filterFav: "Favorit",
        emptyFav: "Belum ada sepatu favorit",
      },
      nav: {
        home: "Beranda",
        wishlist: "Wishlist",
        searchPlaceholder: "Fitur pencarian akan segera hadir!",
      },
      productCard: {
        soldOutBadge: "SOLD OUT",
        sizePrefix: "Size",
        noImageTitle: "Belum Ada Foto",
        errorImageTitle: "Gambar Gagal Dimuat",
        buyButton: "Beli Sekarang",
      },
      modal: {
        titleTemplate: "Beli {{productName}}",
        subtitle: "Pilih metode transaksi yang Anda inginkan.",
        waButton: "Beli via WhatsApp",
        shopeeButton: "Beli via Shopee",
        waMessageTemplate: "Halo {{brandName}}, saya mau beli {{productName}} {{productSize}}seharga {{productPrice}}. Masih ada?",
      },
      settings: {
        title: "Pengaturan",
        darkTheme: "Tema Gelap",
        language: "Bahasa",
      }
    }
  },
  en: {
    translation: {
      home: {
        heroTitle: "Ready Stock.",
        heroSubtitle: "Original hype sneakers at student prices, grab them before they're gone!",
        filterAll: "All Products",
        filterFav: "Favorites",
        emptyFav: "No favorites yet",
      },
      nav: {
        home: "Home",
        wishlist: "Wishlist",
        searchPlaceholder: "Search feature coming soon!",
      },
      productCard: {
        soldOutBadge: "SOLD OUT",
        sizePrefix: "Size",
        noImageTitle: "No Photo Available",
        errorImageTitle: "Failed to Load Image",
        buyButton: "Buy Now",
      },
      modal: {
        titleTemplate: "Buy {{productName}}",
        subtitle: "Choose your preferred payment method.",
        waButton: "Buy via WhatsApp",
        shopeeButton: "Buy via Shopee",
        waMessageTemplate: "Hello {{brandName}}, I want to buy {{productName}} {{productSize}}for {{productPrice}}. Is it still available?",
      },
      settings: {
        title: "Settings",
        darkTheme: "Dark Theme",
        language: "Language",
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
