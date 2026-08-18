import { Home, Heart } from 'lucide-react';
import { cn } from '../lib/utils';
import { useTranslation } from 'react-i18next';

export function BottomNav() {
  const { t } = useTranslation();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-xl border-t border-border pb-safe md:hidden">
      <div className="max-w-md md:max-w-3xl lg:max-w-6xl mx-auto flex items-center justify-evenly h-16 px-4">
        <NavButton icon={Home} label={t('nav.home')} isActive={true} />
        <NavButton icon={Heart} label={t('nav.wishlist')} />
      </div>
    </div>
  );
}

function NavButton({ icon: Icon, label, isActive = false }: { icon: any, label: string, isActive?: boolean }) {
  return (
    <button className={cn(
      "flex flex-col items-center justify-center gap-1 w-20 h-full transition-all active:scale-95",
      isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
    )}>
      <Icon className={cn("w-6 h-6", isActive && "fill-primary/20")} strokeWidth={isActive ? 2.5 : 2} />
      <span className="text-[10px] font-bold">{label}</span>
    </button>
  );
}
