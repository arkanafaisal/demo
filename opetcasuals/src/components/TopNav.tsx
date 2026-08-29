import { Search, Settings } from 'lucide-react';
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
  const { isSearchOpen, toggleSearch, searchQuery, showWishlistOnly, selectedTags } = useUIStore();

  let activeFilterCount = 0;
  if (searchQuery.trim() !== '') activeFilterCount++;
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

          <div className="flex items-center gap-1">
            <button
              onClick={() => setIsSettingsOpen(true)}
              className="p-2 text-muted-foreground hover:text-foreground transition-colors active:scale-95 cursor-pointer"
              title={t('settings.title') || "Pengaturan"}
            >
              <Settings className="w-6 h-6" />
            </button>
            <button
              onClick={toggleSearch}
              className={cn(
                "p-2 -mr-2 transition-colors active:scale-95 relative cursor-pointer",
                isSearchOpen || activeFilterCount > 0 ? "text-primary" : "text-muted-foreground hover:text-foreground"
              )}
              title={isSearchOpen ? "Tutup Pencarian" : "Cari & Saring"}
            >
              <Search className={cn("w-6 h-6", (isSearchOpen || activeFilterCount > 0) && "fill-primary/20")} />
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
