import { Home, Heart } from 'lucide-react';
import { cn } from '../lib/utils';
import { siteConfig } from '../config/site';

export function BottomNav() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-xl border-t border-border pb-safe">
      <div className="max-w-md mx-auto flex items-center justify-evenly h-16 px-4">
        <NavButton icon={Home} label={siteConfig.nav.home} isActive={true} />
        <NavButton icon={Heart} label={siteConfig.nav.wishlist} />
      </div>
    </div>
  );
}

function NavButton({ icon: Icon, label, isActive }: { icon: any, label: string, isActive?: boolean }) {
  return (
    <button className={cn(
      "flex flex-1 flex-col items-center justify-center gap-1 h-full transition-colors active:scale-95",
      isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
    )}>
      <Icon className={cn("w-6 h-6", isActive && "fill-current")} />
      <span className="text-[11px] font-bold">{label}</span>
    </button>
  );
}
