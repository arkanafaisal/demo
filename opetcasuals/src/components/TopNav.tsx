import { Search, Settings } from 'lucide-react';
import { Logo } from './Logo';
import { siteConfig } from '../i18n/config';
import { useUIStore } from '../store/uiStore';
import { useState } from 'react';
import { cn } from '../lib/utils';
import { SettingsModal } from './SettingsModal';
import { SearchDropdown } from './SearchDropdown';

export function TopNav() {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const { isSearchOpen, toggleSearch } = useUIStore();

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

        {/* Modular Filter/Search Extension Layer */}
        <SearchDropdown />
      </nav>

      {/* Modular Settings Modal */}
      <SettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)} 
      />
    </>
  );
}
