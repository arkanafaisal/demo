import { Heart, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useUIStore } from '../store/uiStore';
import { useWishlistStore } from '../store/wishlistStore';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../lib/utils';
import { useRef, useEffect } from 'react';

export function SearchDropdown({ uniqueTags = [], filteredCount = 0 }: { uniqueTags?: string[], filteredCount?: number }) {
  const { t } = useTranslation();
  const { showWishlistOnly, setShowWishlistOnly, selectedTags, toggleTag, isSearchOpen, searchQuery, setSearchQuery } = useUIStore();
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
              
              {/* Search Input (Mobile Only) */}
            <div className="relative lg:hidden">
              <input
                ref={inputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('nav.searchPlaceholder') || "Cari nama sepatu..."}
                className="block w-full pl-4 pr-12 py-3 bg-muted/50 border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all font-medium"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center transition-all hover:opacity-70 active:scale-90 cursor-pointer"
                  title="Hapus pencarian"
                >
                  <X className="h-6 w-6 text-destructive" strokeWidth={3} />
                </button>
              )}
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
                  Filter <span className="lowercase normal-case font-medium text-sm">({filteredCount} ditemukan)</span>
                </p>
                {/* Favorit Toggle */}
                <button 
                  onClick={() => setShowWishlistOnly(!showWishlistOnly)}
                  className={cn("px-3 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 cursor-pointer", showWishlistOnly ? "bg-destructive text-destructive-foreground shadow-sm" : "bg-muted border border-border text-muted-foreground hover:brightness-95")}
                  title={showWishlistOnly ? "Kembali tampilkan semua sepatu" : "Hanya tampilkan sepatu favorit saya"}
                >
                  <Heart className={cn("w-3.5 h-3.5", showWishlistOnly && "fill-current")} />
                  {t('home.filterFav')} {wishlistedIds.length > 0 && `(${wishlistedIds.length})`}
                </button>
              </div>
              
              {/* Tags (Horizontal Scroll, 2 rows) */}
              <div className="grid grid-rows-2 grid-flow-col gap-2 overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] w-full pb-1">
                {uniqueTags.map(tag => {
                  const isSelected = selectedTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      onClick={() => toggleTag(tag)}
                      className={cn(
                        "px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap shrink-0 border h-full cursor-pointer",
                        isSelected 
                          ? "bg-primary border-primary text-primary-foreground shadow-sm" 
                          : "bg-muted border-border text-muted-foreground hover:brightness-95"
                      )}
                      title={isSelected ? `Hapus saringan: ${tag}` : `Saring dengan tag: ${tag}`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>

            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
