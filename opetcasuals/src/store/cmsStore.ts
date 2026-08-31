import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type HeroContent = {
  heroTitle: string;
  heroSubtitle: string;
  waMessageText: string;
  paymentInfo: string;
};

type CmsState = {
  content: {
    whatsapp?: string;
    instagramUrl?: string;
    shopeeUrl?: string;
    id: HeroContent;
    en: HeroContent;
  };
  setContent: (newContent: Partial<CmsState['content']>) => void;
  updateHeroContent: (lang: 'id' | 'en', newContent: Partial<HeroContent>) => void;
};

export const useCmsStore = create<CmsState>()(
  persist(
    (set) => ({
      content: {
        whatsapp: "6289510504341",
        instagramUrl: "https://instagram.com",
        shopeeUrl: "https://shopee.co.id",
        id: {
          heroTitle: "Ready Stock",
          heroSubtitle: "Sepatu hype original harga pelajar, sikat sebelum diambil orang!",
          waMessageText: "Halo {{brandName}}, saya mau tanya tentang {{productName}} {{productSize}}. Apakah masih ada?",
          paymentInfo: "Kami melayani pembayaran melalui transfer bank langsung, pemesanan aman via Shopee, atau Cash On Delivery (COD) khusus untuk area Surakarta/Solo. Silakan hubungi admin untuk detail lebih lanjut."
        },
        en: {
          heroTitle: "Ready Stock",
          heroSubtitle: "Original hype sneakers at student prices, grab them before they're gone!",
          waMessageText: "Hello {{brandName}}, I want to ask about {{productName}} {{productSize}}. Is it still available?",
          paymentInfo: "We accept direct bank transfers, secure orders via Shopee, or Cash On Delivery (COD) specifically for the Surakarta/Solo area. Please contact our admin for more details."
        }
      },
      setContent: (newContent) =>
        set((state) => ({
          content: {
            ...state.content,
            ...newContent
          }
        })),
      updateHeroContent: (lang, newContent) => 
        set((state) => ({
          content: {
            ...state.content,
            [lang]: {
              ...state.content[lang],
              ...newContent
            }
          }
        }))
    }),
    {
      name: 'cms-storage',
    }
  )
);
