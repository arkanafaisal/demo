import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type HeroContent = {
  heroTitle: string;
  heroSubtitle: string;
  purchaseOptionsText: string;
  waMessageText: string;
};

type CmsState = {
  content: {
    whatsapp?: string;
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
        id: {
          heroTitle: "Ready Stock",
          heroSubtitle: "Sepatu hype original harga pelajar, sikat sebelum diambil orang!",
          purchaseOptionsText: "Tertarik dengan sepatu ini? Silakan pilih metode pembelian di bawah ini:",
          waMessageText: "Halo {{brandName}}, saya mau tanya tentang {{productName}} {{productSize}}. Apakah masih ada?"
        },
        en: {
          heroTitle: "Ready Stock",
          heroSubtitle: "Original hype sneakers at student prices, grab them before they're gone!",
          purchaseOptionsText: "Interested in this shoe? Please choose a purchase method below:",
          waMessageText: "Hello {{brandName}}, I want to ask about {{productName}} {{productSize}}. Is it still available?"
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
