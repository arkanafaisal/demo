import { Search, Settings, SlidersHorizontal, X } from 'lucide-react';
import { Logo } from './Logo';
import { siteConfig } from '../i18n/config';
import { useUIStore } from '../store/uiStore';
import { useState } from 'react';
import { cn } from '../lib/utils';
import { SettingsModal } from './SettingsModal';
import { SearchDropdown } from './SearchDropdown';
import { useTranslation } from 'react-i18next';

export function TopNav({ uniqueTags = [], filteredCount = 0, isAdminMode, onLogout }: { uniqueTags?: string[], filteredCount?: number, isAdminMode?: boolean, onLogout?: () => void }) {
  const { t } = useTranslation();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const { isSearchOpen, toggleSearch, searchQuery, setSearchQuery, showWishlistOnly, selectedTags } = useUIStore();

  let activeFilterCount = 0;
  if (showWishlistOnly) activeFilterCount++;
  activeFilterCount += selectedTags.length;

  return (
    <>
      <nav className="border-b border-border bg-background sticky top-0 z-50">
        <div className="max-w-md md:max-w-3xl lg:max-w-6xl w-full mx-auto px-4 h-16 flex items-center justify-between relative z-10">
          <div className="flex items-center gap-3 font-black text-xl tracking-tight">
            {isAdminMode ? (
              <span className="text-primary font-extrabold uppercase">{t('nav.adminMode')}</span>
            ) : (
              <>
                <Logo className="w-10 h-10" />
                <span>{siteConfig.brand.name}</span>
              </>
            )}
          </div>

          {!isAdminMode && (
            <div className="hidden md:flex items-center gap-10 text-base font-medium text-foreground/80 absolute left-1/2 -translate-x-1/2">
              <a href="#products" className="hover:text-primary hover:scale-105 transition-all">{t('nav.collection')}</a>
              <a href="#order-info" className="hover:text-primary hover:scale-105 transition-all">{t('nav.howToOrder')}</a>
            </div>
          )}

          <div className="flex items-center gap-1">
            {/* Desktop Search Input */}
            {!isAdminMode && (
              <div className="hidden lg:flex relative mr-4 w-64 lg:order-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('nav.searchPlaceholder') || "Cari nama sepatu..."}
                  className="w-full pl-9 pr-8 py-2 bg-muted/30 border border-border rounded-full text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/50 focus:bg-background transition-all"
                />
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center transition-all hover:opacity-70 active:scale-90 cursor-pointer"
                    title="Hapus pencarian"
                  >
                    <X className="h-4 w-4 text-destructive" strokeWidth={3} />
                  </button>
                )}
              </div>
            )}

            <button
              onClick={() => setIsSettingsOpen(true)}
              className="p-2 text-muted-foreground hover:text-foreground transition-colors active:scale-95 cursor-pointer order-1 lg:order-3 lg:-mr-2"
              title={t('settings.title') || "Pengaturan"}
            >
              <Settings className="w-6 h-6" />
            </button>
            <button
              onClick={toggleSearch}
              className={cn(
                "p-2 -mr-2 lg:mr-0 transition-colors active:scale-95 relative cursor-pointer order-2",
                isSearchOpen || activeFilterCount > 0 ? "text-primary" : "text-muted-foreground hover:text-foreground"
              )}
              title={isSearchOpen ? "Tutup" : "Cari & Saring"}
            >
              <Search className={cn("w-6 h-6 lg:hidden", (isSearchOpen || activeFilterCount > 0) && "fill-primary/20")} />
              <SlidersHorizontal className={cn("hidden lg:block w-5 h-5")} />
              {activeFilterCount > 0 && (
                <span className="absolute top-1 right-1 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground outline outline-2 outline-background">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Modular Filter/Search Extension Layer */}
        <SearchDropdown uniqueTags={uniqueTags} filteredCount={filteredCount} />
      </nav>

      {/* Modular Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        isAdminMode={isAdminMode}
        onLogout={onLogout}
      />
    </>
  );
}
