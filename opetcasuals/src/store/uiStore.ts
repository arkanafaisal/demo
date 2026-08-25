import { create } from 'zustand';

interface UIState {
  showWishlistOnly: boolean;
  setShowWishlistOnly: (show: boolean) => void;
  selectedTags: string[];
  toggleTag: (tag: string) => void;
  isSearchOpen: boolean;
  toggleSearch: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const useUIStore = create<UIState>((set) => ({
  showWishlistOnly: false,
  setShowWishlistOnly: (show) => set({ showWishlistOnly: show }),
  selectedTags: [],
  toggleTag: (tag) => set((state) => ({
    selectedTags: state.selectedTags.includes(tag) 
      ? state.selectedTags.filter(t => t !== tag)
      : [...state.selectedTags, tag]
  })),
  isSearchOpen: false,
  toggleSearch: () => set((state) => ({ isSearchOpen: !state.isSearchOpen })),
  searchQuery: '',
  setSearchQuery: (query) => set({ searchQuery: query }),
}));
