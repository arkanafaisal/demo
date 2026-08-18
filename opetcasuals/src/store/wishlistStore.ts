import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface WishlistState {
  wishlistedIds: string[];
  toggleWishlist: (id: string) => void;
  isWishlisted: (id: string) => boolean;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      wishlistedIds: [],
      toggleWishlist: (id) => set((state) => {
        const isCurrentlyWishlisted = state.wishlistedIds.includes(id);
        return {
          wishlistedIds: isCurrentlyWishlisted
            ? state.wishlistedIds.filter(wId => wId !== id)
            : [...state.wishlistedIds, id]
        };
      }),
      isWishlisted: (id) => get().wishlistedIds.includes(id),
    }),
    {
      name: 'opet-wishlist',
    }
  )
);
