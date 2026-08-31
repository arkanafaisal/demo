import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Pencil, Save, X, MapPin, ShoppingBag, MessageCircle } from 'lucide-react';
import { useCmsStore } from '../store/cmsStore';
import { SOLO_SVG_PATH } from '../utils/soloPath';
import { useTranslation } from 'react-i18next';

function AnimatedNumber({ value }: { value: number }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1200;
    const increment = Math.max(1, value / (duration / 16));
    
    if (value === 0) return setDisplay(0);

    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setDisplay(value);
        clearInterval(timer);
      } else {
        setDisplay(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [value]);

  return <span>{display}</span>;
}

interface HeroSectionProps {
  title: string;
  subtitle: string;
  isAdminMode?: boolean;
  onSave?: (title: string, subtitle: string) => void;
  totalProducts?: number;
  totalSold?: number;
  totalAvailable?: number;
}

export function HeroSection({ title, subtitle, isAdminMode, onSave, totalProducts = 0, totalSold = 0, totalAvailable = 0 }: HeroSectionProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [tempTitle, setTempTitle] = useState('');
  const [tempSubtitle, setTempSubtitle] = useState('');
  const { t } = useTranslation();

  const content = useCmsStore((state) => state.content);
  const waMessage = "Halo admin Opet Casuals, saya ingin bertanya tentang...";
  const waHref = `https://wa.me/${content.whatsapp}?text=${encodeURIComponent(waMessage)}`;

  const socialButtons = (
    <>
      <a 
        href="https://instagram.com" 
        target="_blank" 
        rel="noopener noreferrer"
        className="flex items-center justify-center bg-gradient-to-tr from-[#f09433] via-[#e6683c] to-[#bc1888] text-white w-10 h-10 rounded-full font-semibold transition-transform hover:scale-110 active:scale-95 shadow-sm"
        title="Instagram"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      </a>
      
      <a 
        href="https://shopee.co.id" 
        target="_blank" 
        rel="noopener noreferrer"
        className="flex items-center justify-center bg-[#ee4d2d] hover:bg-[#d44126] text-white w-10 h-10 rounded-full font-semibold transition-transform hover:scale-110 active:scale-95 shadow-sm"
        title="Shopee Store"
      >
        <ShoppingBag className="w-5 h-5" />
      </a>

      <a 
        href={waHref} 
        target="_blank" 
        rel="noopener noreferrer"
        className="flex items-center justify-center bg-[#25D366] hover:bg-[#20bd5a] text-white w-10 h-10 rounded-full font-semibold transition-transform hover:scale-110 active:scale-95 shadow-sm"
        title="WhatsApp Admin"
      >
        <MessageCircle className="w-5 h-5" />
      </a>
    </>
  );

  const handleEditClick = () => {
    setTempTitle(title);
    setTempSubtitle(subtitle);
    setIsEditing(true);
  };

  const handleSave = () => {
    if (onSave) {
      onSave(tempTitle, tempSubtitle);
    }
    setIsEditing(false);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-12 lg:gap-8 items-center lg:items-start justify-between w-full">
      {/* Left side: Hero Text + Stats */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className={`w-full lg:w-3/5 ${isAdminMode ? 'relative group inline-block mx-auto' : ''}`}
      >
        {isEditing && isAdminMode ? (
          <div className="relative z-10 w-full flex flex-col items-center md:items-start gap-6 text-center md:text-left">
            <div className="w-full">
              <input
                type="text"
                value={tempTitle}
                onChange={(e) => setTempTitle(e.target.value)}
                className="text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tight bg-transparent outline-none w-full p-0 m-0 border-b border-dashed border-primary/50 focus:border-primary/100 placeholder:text-muted-foreground/30 text-center md:text-left"
                autoFocus
              />
              <textarea
                value={tempSubtitle}
                onChange={(e) => setTempSubtitle(e.target.value)}
                rows={3}
                className="text-muted-foreground mt-2 md:mt-4 md:text-xl lg:text-2xl w-full bg-transparent outline-none p-0 border-b border-dashed border-primary/50 focus:border-primary/100 resize-none placeholder:text-muted-foreground/30 text-center md:text-left"
              />
            </div>
            <div className="flex justify-center md:justify-start gap-3 mt-6">
              <button 
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 rounded-xl font-semibold border border-border hover:bg-muted transition-colors flex items-center gap-2 text-sm"
              >
                <X className="w-4 h-4" /> Batal
              </button>
              <button 
                onClick={handleSave}
                className="px-4 py-2 rounded-xl font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors flex items-center gap-2 shadow-md text-sm"
              >
                <Save className="w-4 h-4" /> Simpan
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Hover Outline & Pencil for Admin Mode */}
            {isAdminMode && (
              <>
                <div className="absolute -inset-2 md:-inset-4 bg-primary/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center border border-primary/20 border-dashed z-0 pointer-events-none" />
                <button 
                  onClick={handleEditClick}
                  className="absolute top-0 right-0 sm:top-[-4px] sm:right-[-4px] z-10 p-2 sm:p-2.5 bg-primary text-primary-foreground rounded-full shadow-lg transition-all hover:scale-110 active:scale-95 cursor-pointer"
                  title="Edit Teks Utama"
                >
                  <Pencil className="w-4 h-4" />
                </button>
              </>
            )}
            
            {/* Actual Text */}
            <div className="relative z-10 pointer-events-none flex flex-col items-start gap-6 md:gap-8 w-full text-left">
              <div className="w-full flex flex-col md:flex-row lg:flex-col items-start md:items-center lg:items-start justify-between gap-8 md:gap-6 lg:gap-8">
                <h1 className="text-2xl md:text-3xl lg:text-5xl font-extrabold tracking-tight leading-tight md:leading-snug text-foreground/90 w-full md:w-3/5 lg:w-full max-w-3xl">
                  {subtitle}
                </h1>
                
                <div className="mt-0 md:mt-0 flex flex-row md:flex-col lg:flex-row items-center md:items-end lg:items-center justify-start md:justify-center lg:justify-start gap-6 md:gap-5 lg:gap-8 w-full md:w-auto lg:w-full pointer-events-auto">
                  <a href="#products" className="order-1 md:order-2 lg:order-1 inline-flex items-center justify-center bg-primary text-primary-foreground font-semibold px-6 py-3 md:px-8 md:py-4 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all active:scale-95 text-sm md:text-base shrink-0">
                    {t('home.seeCollection')}
                  </a>

                  {totalProducts > 5 && (
                    <div className="order-2 md:order-1 lg:order-2 flex flex-row items-center gap-5 text-muted-foreground shrink-0">
                      <div className="flex flex-col items-center gap-0.5">
                        <span className="font-extrabold text-foreground text-2xl md:text-3xl lg:text-4xl"><AnimatedNumber value={totalAvailable} /></span>
                        <span className="font-semibold tracking-widest text-[9px] md:text-[10px] uppercase text-muted-foreground/70">{t('home.available')}</span>
                      </div>
                      <div className="w-px h-10 bg-border" />
                      <div className="flex flex-col items-center gap-0.5">
                        <span className="font-extrabold text-foreground text-2xl md:text-3xl lg:text-4xl"><AnimatedNumber value={totalSold} /></span>
                        <span className="font-semibold tracking-widest text-[9px] md:text-[10px] uppercase text-muted-foreground/70">{t('home.sold')}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </>
        )}
      </motion.div>

      {/* Right side: Cara Pembelian + Map */}
      <div id="order-info" className="w-full lg:w-2/5 shrink-0 scroll-mt-24 flex flex-col md:flex-row lg:flex-col items-center justify-center gap-6 md:gap-10 lg:gap-6">
        
        {/* Map and Socials (Mobile/PC) */}
        <div className="flex flex-row items-center justify-center gap-10 md:gap-0 lg:gap-10 w-full">
          {/* Map */}
          <div className="relative w-full max-w-[140px] md:max-w-[240px] lg:max-w-[150px] flex items-center justify-center group pointer-events-none">
            <svg 
              viewBox="-5 -5 110 85" 
              className="w-full fill-primary/10 stroke-primary stroke-[0.5] sm:stroke-1 opacity-80 drop-shadow-sm group-hover:scale-[1.03] transition-transform duration-700"
            >
              <path d={SOLO_SVG_PATH} />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center mt-2 pointer-events-auto">
              <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-primary drop-shadow-md mb-0.5" />
              <span className="font-extrabold text-[10px] sm:text-xs tracking-widest uppercase text-foreground bg-background/50 backdrop-blur-sm px-1.5 py-0.5 rounded-sm">Solo</span>
            </div>
          </div>
          
          {/* Socials (flex-col) for Mobile and PC */}
          <div className="flex flex-col md:hidden lg:flex gap-3 shrink-0 bg-background/40 backdrop-blur-md border border-border/50 shadow-sm p-3 rounded-2xl">
            {socialButtons}
          </div>
        </div>

        {/* Purchase Info & Socials (Tablet) */}
        <div className="flex flex-col items-center md:items-start lg:items-center justify-center gap-4 text-center md:text-left lg:text-center max-w-sm">
          <div>
            <h3 className="text-xl font-extrabold tracking-tight mb-2">{t('home.howToOrderTitle')}</h3>
            <p className="text-muted-foreground text-sm md:text-base lg:text-sm leading-relaxed">
              {t('home.howToOrderDesc')}
            </p>
          </div>

          {/* Socials (flex-row) for Tablet */}
          <div className="hidden md:flex lg:hidden flex-wrap gap-3 mt-2">
            {socialButtons}
          </div>
        </div>
      </div>
      
    </div>
  );
}
