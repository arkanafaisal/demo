import { Search, Globe, Moon, Sun, Settings, X, Heart } from 'lucide-react';
import { Logo } from './Logo';
import { siteConfig } from '../i18n/config';
import { useTranslation } from 'react-i18next';
import { useThemeStore } from '../store/themeStore';
import { useWishlistStore } from '../store/wishlistStore';
import { useUIStore } from '../store/uiStore';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../lib/utils';

export function TopNav() {
  const { t, i18n } = useTranslation();
  const theme = useThemeStore(state => state.theme);
  const toggleTheme = useThemeStore(state => state.toggleTheme);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  
  const { filterMode, setFilterMode, isSearchOpen, toggleSearch } = useUIStore();
  const wishlistedIds = useWishlistStore(state => state.wishlistedIds);

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'id' ? 'en' : 'id');
  };

  return (
    <>
      <nav className="border-b border-border bg-background/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-md md:max-w-3xl lg:max-w-6xl w-full mx-auto px-4 h-16 flex items-center justify-between relative z-10">
          <div className="flex items-center gap-3 font-black text-xl tracking-tight">
            <Logo className="w-10 h-10" />
            <span>{siteConfig.brand.name}</span>
          </div>

          <div className="flex items-center gap-1">
            <button 
              onClick={() => setIsSettingsOpen(true)}
              className="p-2 text-muted-foreground hover:text-foreground transition-colors active:scale-95"
            >
              <Settings className="w-6 h-6" />
            </button>
            <button 
              onClick={toggleSearch}
              className={cn(
                "p-2 -mr-2 transition-colors active:scale-95",
                isSearchOpen ? "text-primary" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Search className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Filter/Search Extension Layer */}
        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="absolute left-0 right-0 top-[100%] border-b border-border/50 bg-background/95 backdrop-blur-xl shadow-lg overflow-hidden"
            >
              <div className="max-w-md md:max-w-3xl lg:max-w-6xl mx-auto px-4 py-5 flex flex-col gap-3">
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Filter & Pencarian</p>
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
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Settings Modal */}
      <AnimatePresence>
        {isSettingsOpen && (
          <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm" 
              onClick={() => setIsSettingsOpen(false)}
            />
            <motion.div 
              initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative z-50 w-full max-w-md bg-background rounded-t-[2.5rem] sm:rounded-[2rem] p-6 pb-12 sm:pb-6 shadow-2xl border-t border-border"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold">{t('settings.title')}</h2>
                <button onClick={() => setIsSettingsOpen(false)} className="p-2 bg-muted rounded-full">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex flex-col gap-4">
                {/* Theme Toggle */}
                <div className="flex items-center justify-between p-4 bg-muted/50 rounded-2xl border border-border/50">
                  <div className="flex items-center gap-3">
                    {theme === 'dark' ? <Moon className="w-5 h-5 text-primary" /> : <Sun className="w-5 h-5 text-amber-500" />}
                    <span className="font-semibold">{t('settings.darkTheme')}</span>
                  </div>
                  <button 
                    onClick={toggleTheme}
                    className={cn(
                      "w-12 h-6 rounded-full transition-colors relative",
                      theme === 'dark' ? "bg-primary" : "bg-border"
                    )}
                  >
                    <div className={cn(
                      "w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform",
                      theme === 'dark' ? "translate-x-6" : "translate-x-0.5"
                    )} />
                  </button>
                </div>

                {/* Language Toggle */}
                <div className="flex items-center justify-between p-4 bg-muted/50 rounded-2xl border border-border/50">
                  <div className="flex items-center gap-3">
                    <Globe className="w-5 h-5 text-blue-500" />
                    <span className="font-semibold">{t('settings.language')}</span>
                  </div>
                  <button 
                    onClick={toggleLanguage}
                    className="px-4 py-1.5 bg-background border border-border rounded-lg font-bold text-sm uppercase shadow-sm active:scale-95 transition-transform"
                  >
                    {i18n.language}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
