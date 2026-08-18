import { Search, Globe } from 'lucide-react';
import { Logo } from './Logo';
import { siteConfig } from '../i18n/config';
import { useTranslation } from 'react-i18next';

export function TopNav() {
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'id' ? 'en' : 'id');
  };

  return (
    <nav className="border-b border-border bg-background/80 backdrop-blur-xl sticky top-0 z-40">
      <div className="max-w-md mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3 font-black text-xl tracking-tight">
          <Logo className="w-10 h-10" />
          <span>{siteConfig.brand.name}</span>
        </div>
        <div className="flex items-center gap-1">
          <button 
            onClick={toggleLanguage}
            className="p-2 text-muted-foreground hover:text-foreground transition-colors active:scale-95 flex items-center gap-1 font-bold text-sm"
          >
            <Globe className="w-5 h-5" />
            <span className="uppercase">{i18n.language}</span>
          </button>
          <button 
            onClick={() => alert(t('nav.searchPlaceholder'))}
            className="p-2 text-muted-foreground hover:text-foreground transition-colors active:scale-95"
          >
            <Search className="w-6 h-6" />
          </button>
        </div>
      </div>
    </nav>
  );
}
