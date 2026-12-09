import { Moon, Sun, Globe, LogOut } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useThemeStore } from '../store/themeStore';
import { ResponsiveModal } from './ResponsiveModal';
import { cn } from '../lib/utils';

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
  
  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'id' ? 'en' : 'id');
  };

  return (
    <ResponsiveModal isOpen={isOpen} onClose={onClose} className="max-w-md pb-6 sm:pb-0">
      <div className="p-6 w-full flex flex-col">
        {/* Desktop Header */}
        <div className="hidden sm:flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold pr-10">{t('settings.title')}</h2>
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
                  <span>{t('settings.logout')}</span>
                </button>
              )}
            </div>
      </div>
    </ResponsiveModal>
  );
}
