import { Moon, Sun, Globe, X, LogOut } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useThemeStore } from '../store/themeStore';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../lib/utils';
import { useScrollLock } from '../hooks/useScrollLock';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  isAdminMode?: boolean;
  onLogout?: () => void;
}

export function SettingsModal({ isOpen, onClose, isAdminMode, onLogout }: SettingsModalProps) {
  const { t, i18n } = useTranslation();
  const theme = useThemeStore(state => state.theme);
  const toggleTheme = useThemeStore(state => state.toggleTheme);
  
  useScrollLock(isOpen);

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'id' ? 'en' : 'id');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm" 
            onClick={onClose}
          />
          <motion.div 
            initial={{ y: "100%" }} animate={{ y: 0 }} 
            exit={{ 
              y: "100%",
              transition: { type: "spring", bounce: 0, duration: 0.3 }
            }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            drag="y"
            dragDirectionLock
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 1 }}
            onDragEnd={(_e, info) => {
              if (info.offset.y > 100 || info.velocity.y > 400) {
                onClose();
              }
            }}
            className="relative z-50 w-full max-w-md bg-background rounded-t-[2.5rem] sm:rounded-[2rem] p-6 pb-12 sm:pb-6 shadow-2xl border-t-2 sm:border border-foreground/10 dark:border-white/30 sm:dark:border-border"
          >
            {/* Drag Handle (Mobile only) */}
            <div className="w-full flex justify-center mb-6 sm:hidden shrink-0">
              <div className="w-12 h-1.5 bg-foreground/20 dark:bg-white/40 rounded-full" />
            </div>

            {/* Desktop Header */}
            <div className="hidden sm:flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">{t('settings.title')}</h2>
              <button onClick={onClose} className="p-2 bg-muted rounded-full hover:bg-muted/80 transition-colors cursor-pointer" title="Tutup Pengaturan">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between p-4 bg-muted/50 rounded-2xl border border-border/50">
                <div className="flex items-center gap-3">
                  {theme === 'dark' ? <Moon className="w-5 h-5 text-primary" /> : <Sun className="w-5 h-5 text-amber-500" />}
                  <span className="font-semibold">{t('settings.darkTheme')}</span>
                </div>
                <button 
                  onClick={toggleTheme}
                  className={cn(
                    "w-12 h-6 rounded-full transition-colors relative cursor-pointer",
                    theme === 'dark' ? "bg-primary" : "bg-border"
                  )}
                  title={theme === 'dark' ? "Ubah ke Mode Terang" : "Ubah ke Mode Gelap"}
                >
                  <div className={cn(
                    "w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform",
                    theme === 'dark' ? "translate-x-6" : "translate-x-0.5"
                  )} />
                </button>
              </div>

              <div className="flex items-center justify-between p-4 bg-muted/50 rounded-2xl border border-border/50">
                <div className="flex items-center gap-3">
                  <Globe className="w-5 h-5 text-primary" />
                  <span className="font-semibold">{t('settings.language')}</span>
                </div>
                <button 
                  onClick={toggleLanguage}
                  className="px-4 py-1.5 bg-background border border-border rounded-lg font-bold text-sm uppercase shadow-sm active:scale-95 transition-transform cursor-pointer"
                  title="Ganti Bahasa (ID/EN)"
                >
                  {i18n.language}
                </button>
              </div>

              {isAdminMode && onLogout && (
                <button 
                  onClick={() => {
                    onClose();
                    onLogout();
                  }}
                  className="mt-2 flex items-center justify-center gap-2 w-full p-4 bg-destructive text-destructive-foreground rounded-2xl font-bold shadow-sm active:scale-95 transition-transform cursor-pointer"
                >
                  <LogOut className="w-5 h-5" />
                  <span>Logout CMS</span>
                </button>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
