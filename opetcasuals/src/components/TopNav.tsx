import { Search } from 'lucide-react';
import { Logo } from './Logo';
import { siteConfig } from '../config/site';

export function TopNav() {
  return (
    <nav className="border-b border-border bg-background/80 backdrop-blur-xl sticky top-0 z-40">
      <div className="max-w-md mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3 font-black text-xl tracking-tight">
          <Logo className="w-10 h-10" />
          <span>{siteConfig.brand.name}</span>
        </div>
        <button 
          onClick={() => alert(siteConfig.nav.searchPlaceholder)}
          className="p-2 -mr-2 text-muted-foreground hover:text-foreground transition-colors active:scale-95"
        >
          <Search className="w-6 h-6" />
        </button>
      </div>
    </nav>
  );
}
