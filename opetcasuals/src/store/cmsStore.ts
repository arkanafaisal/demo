import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type HeroContent = {
  heroTitle: string;
  heroSubtitle: string;
};

type CmsState = {
  content: {
    id: HeroContent;
    en: HeroContent;
  };
  updateHeroContent: (lang: 'id' | 'en', newContent: Partial<HeroContent>) => void;
};

export const useCmsStore = create<CmsState>()(
  persist(
    (set) => ({
      content: {
        id: {
          heroTitle: "Ready Stock",
          heroSubtitle: "Sepatu hype original harga pelajar, sikat sebelum diambil orang!",
        },
        en: {
          heroTitle: "Ready Stock",
          heroSubtitle: "Original hype sneakers at student prices, grab them before they're gone!",
        }
      },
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
