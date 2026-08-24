import { create } from 'zustand';

interface UIState {
  filterMode: 'all' | 'wishlist';
  setFilterMode: (mode: 'all' | 'wishlist') => void;
  isSearchOpen: boolean;
  toggleSearch: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const useUIStore = create<UIState>((set) => ({
  filterMode: 'all',
  setFilterMode: (mode) => set({ filterMode: mode }),
  isSearchOpen: false,
  toggleSearch: () => set((state) => ({ isSearchOpen: !state.isSearchOpen })),
  searchQuery: '',
  setSearchQuery: (query) => set({ searchQuery: query }),
}));
