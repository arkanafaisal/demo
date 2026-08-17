import { Home, Search, Heart, User } from 'lucide-react';
import { cn } from '../lib/utils';

export function BottomNav() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-xl border-t border-border pb-safe">
      <div className="max-w-md mx-auto flex items-center justify-around h-16 px-4">
        <NavButton icon={Home} label="Beranda" isActive={true} />
        <NavButton icon={Search} label="Cari" />
        <NavButton icon={Heart} label="Wishlist" />
        <NavButton icon={User} label="Profil" />
      </div>
    </div>
  );
}

function NavButton({ icon: Icon, label, isActive }: { icon: any, label: string, isActive?: boolean }) {
  return (
    <button className={cn(
      "flex flex-col items-center justify-center gap-1 w-16 h-full transition-colors",
      isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
    )}>
      <Icon className={cn("w-6 h-6", isActive && "fill-current")} />
      <span className="text-[10px] font-medium">{label}</span>
    </button>
  );
}
