import { create } from 'zustand';

interface UIState {
  filterMode: 'all' | 'wishlist';
  setFilterMode: (mode: 'all' | 'wishlist') => void;
  isSearchOpen: boolean;
  toggleSearch: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  filterMode: 'all',
  setFilterMode: (mode) => set({ filterMode: mode }),
  isSearchOpen: false,
  toggleSearch: () => set((state) => ({ isSearchOpen: !state.isSearchOpen })),
}));
