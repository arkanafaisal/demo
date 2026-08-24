import { Heart, Search, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useUIStore } from '../store/uiStore';
import { useWishlistStore } from '../store/wishlistStore';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../lib/utils';
import { useRef, useEffect } from 'react';

export function SearchDropdown() {
  const { t } = useTranslation();
  const { filterMode, setFilterMode, isSearchOpen, searchQuery, setSearchQuery } = useUIStore();
  const wishlistedIds = useWishlistStore(state => state.wishlistedIds);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto focus on open
  useEffect(() => {
    if (isSearchOpen && inputRef.current) {
      // Small delay to allow animation to complete
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  }, [isSearchOpen]);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="absolute left-0 right-0 top-[100%] border-b border-border/50 md:border-none bg-background/95 md:bg-transparent backdrop-blur-xl md:backdrop-blur-none shadow-lg md:shadow-none overflow-hidden md:overflow-visible flex justify-center"
        >
          <div className="w-full max-w-md md:max-w-3xl lg:max-w-6xl mx-auto md:px-4 md:flex md:justify-end">
            <div className="w-full md:w-[360px] px-4 py-5 md:py-4 md:mt-2 flex flex-col gap-5 md:bg-background/95 md:backdrop-blur-xl md:border md:border-border/50 md:rounded-2xl md:shadow-2xl">
              
              {/* Search Input */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-muted-foreground">
                <Search className="h-5 w-5" />
              </div>
              <input
                ref={inputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('nav.searchPlaceholder') || "Cari nama sepatu..."}
                className="block w-full pl-10 pr-10 py-3 bg-muted/50 border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all font-medium"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X className="h-5 w-5 bg-muted rounded-full p-0.5" />
                </button>
              )}
            </div>

            <div className="flex flex-col gap-3">
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Kategori & Filter</p>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setFilterMode('all')}
                  className={cn("px-4 py-2 rounded-xl text-sm font-bold transition-all", filterMode === 'all' ? "bg-primary text-primary-foreground shadow-md" : "bg-muted border border-border text-muted-foreground hover:brightness-95")}
                >
                  {t('home.filterAll')}
                </button>
                <button 
                  onClick={() => setFilterMode('wishlist')}
                  className={cn("px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-2", filterMode === 'wishlist' ? "bg-destructive text-destructive-foreground shadow-md" : "bg-muted border border-border text-muted-foreground hover:brightness-95")}
                >
                  <Heart className={cn("w-4 h-4", filterMode === 'wishlist' && "fill-current")} />
                  {t('home.filterFav')} ({wishlistedIds.length})
                </button>
              </div>
            </div>

            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
