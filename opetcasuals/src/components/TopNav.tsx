import { Search, Globe, Moon, Sun, Settings, X, Home, Heart } from 'lucide-react';
import { Logo } from './Logo';
import { siteConfig } from '../i18n/config';
import { useTranslation } from 'react-i18next';
import { useThemeStore } from '../store/themeStore';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../lib/utils';

export function TopNav() {
  const { t, i18n } = useTranslation();
  const theme = useThemeStore(state => state.theme);
  const toggleTheme = useThemeStore(state => state.toggleTheme);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'id' ? 'en' : 'id');
  };

  return (
    <>
      <nav className="border-b border-border bg-background/80 backdrop-blur-xl sticky top-0 z-40">
        <div className="max-w-md md:max-w-3xl lg:max-w-6xl mx-auto px-4 h-16 flex items-center justify-between relative">
          <div className="flex items-center gap-3 font-black text-xl tracking-tight">
            <Logo className="w-10 h-10" />
            <span>{siteConfig.brand.name}</span>
          </div>

          {/* Desktop Centered Links */}
          <div className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
            <button className="flex items-center gap-2 font-bold text-sm text-primary transition-colors hover:text-primary/80">
              <Home className="w-4 h-4" />
              {t('nav.home')}
            </button>
            <button className="flex items-center gap-2 font-bold text-sm text-muted-foreground transition-colors hover:text-foreground">
              <Heart className="w-4 h-4" />
              {t('nav.wishlist')}
            </button>
          </div>

          <div className="flex items-center gap-1">
            <button 
              onClick={() => setIsSettingsOpen(true)}
              className="p-2 text-muted-foreground hover:text-foreground transition-colors active:scale-95"
            >
              <Settings className="w-6 h-6" />
            </button>
            <button 
              onClick={() => alert(t('nav.searchPlaceholder'))}
              className="p-2 -mr-2 text-muted-foreground hover:text-foreground transition-colors active:scale-95"
            >
              <Search className="w-6 h-6" />
            </button>
          </div>
        </div>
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
