import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, ShoppingBag, ImageOff, Heart, X } from 'lucide-react';
import type { Product } from '../store/mockData';
import { useState, useEffect, useRef } from 'react';
import { cn } from '../lib/utils';
import { siteConfig } from '../i18n/config';
import { useTranslation } from 'react-i18next';
import { useWishlistStore } from '../store/wishlistStore';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [imageErrors, setImageErrors] = useState<Record<number, boolean>>({});
  const { t } = useTranslation();
  
  const { toggleWishlist, isWishlisted } = useWishlistStore();
  const wishlisted = isWishlisted(product.id);
  
  const tagsScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setImageErrors({});
    setActiveImageIndex(0);
  }, [product.images]);

  // Auto-scroll logic for tags
  useEffect(() => {
    const el = tagsScrollRef.current;
    if (!el) return;
    
    let animationFrameId: number;
    let isPaused = false;
    let pauseTimeout: NodeJS.Timeout;
    let currentScroll = el.scrollLeft;

    const scroll = () => {
      if (!isPaused && el.scrollWidth > el.clientWidth) {
        currentScroll += 0.4; // Kecepatan scroll
        el.scrollLeft = currentScroll;
        
        // Jika sudah mentok di ujung kanan
        if (Math.ceil(el.scrollLeft) >= el.scrollWidth - el.clientWidth) {
          isPaused = true;
          // Jeda sejenak di ujung kanan
          setTimeout(() => {
            if (el) {
              el.scrollLeft = 0;
              currentScroll = 0;
            }
            // Berikan jeda napas di awal (setelah reset) agar user bisa membaca tag pertama
            setTimeout(() => {
              isPaused = false;
            }, 1500);
          }, 1500);
        }
      } else {
        // Saat sedang di-pause (user scroll manual), sinkronkan nilai float dengan posisi asli
        currentScroll = el.scrollLeft;
      }
      animationFrameId = requestAnimationFrame(scroll);
    };

    // Mulai animasi setelah jeda baca awal
    const initialDelay = setTimeout(() => {
      animationFrameId = requestAnimationFrame(scroll);
    }, 2000);

    // Pause jika user berinteraksi
    const handleInteraction = () => {
      isPaused = true;
      clearTimeout(pauseTimeout);
      pauseTimeout = setTimeout(() => {
        isPaused = false;
      }, 2500); 
    };

    el.addEventListener('touchstart', handleInteraction, { passive: true });
    el.addEventListener('mousedown', handleInteraction, { passive: true });
    el.addEventListener('wheel', handleInteraction, { passive: true });

    return () => {
      clearTimeout(initialDelay);
      cancelAnimationFrame(animationFrameId);
      clearTimeout(pauseTimeout);
      el.removeEventListener('touchstart', handleInteraction);
      el.removeEventListener('mousedown', handleInteraction);
      el.removeEventListener('wheel', handleInteraction);
    };
  }, []);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const scrollLeft = e.currentTarget.scrollLeft;
    const width = e.currentTarget.clientWidth;
    if (width > 0) {
      const index = Math.round(scrollLeft / width);
      if (index !== activeImageIndex) {
        setActiveImageIndex(index);
      }
    }
  };

  const waMessage = t('modal.waMessageTemplate', {
    brandName: siteConfig.brand.name,
    productName: product.name,
    productSize: product.size ? `(${t('productCard.sizePrefix')} ${product.size}) ` : '',
  });

  const waHref = `https://wa.me/${product.whatsapp || siteConfig.brand.whatsappNumber}?text=${encodeURIComponent(waMessage)}`;

  return (
    <>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        onClick={() => setIsDrawerOpen(true)}
        className="relative bg-card dark:bg-muted/10 text-card-foreground border border-muted-foreground/20 hover:border-muted-foreground/40 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 rounded-2xl overflow-hidden flex flex-col cursor-pointer group"
      >
        <div className="relative aspect-[3/4] w-full bg-muted overflow-hidden">
          
          {/* Heart Button */}
          <button 
            onClick={(e) => { e.stopPropagation(); toggleWishlist(product.id); }}
            className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 p-2 sm:p-2.5 rounded-full bg-background/50 backdrop-blur-md shadow-sm border border-border/20 transition-all hover:scale-110 active:scale-95"
          >
            <Heart className={cn("w-4 h-4 sm:w-5 sm:h-5 transition-colors duration-300", wishlisted ? "fill-destructive text-destructive" : "text-foreground")} />
          </button>

          {product.images.length === 0 ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-muted/80 text-muted-foreground border-b border-border/50">
              <ImageOff className="w-10 h-10 mb-2 opacity-30" />
              <span className="text-xs font-semibold opacity-50">{t('productCard.noImageTitle')}</span>
            </div>
          ) : (
            <div 
              onScroll={handleScroll}
              className={cn(
                "absolute inset-0 flex snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]",
                product.images.length === 1 ? "overflow-x-hidden" : "overflow-x-auto"
              )}
            >
              {product.images.map((img, idx) => (
                <div key={`${img}-${idx}`} className="w-full h-full shrink-0 snap-center relative bg-muted">
                  {imageErrors[idx] ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-muted/80 text-muted-foreground">
                      <ImageOff className="w-8 h-8 mb-2 opacity-30" />
                      <span className="text-[10px] sm:text-xs font-semibold opacity-50 text-center px-2">{t('productCard.errorImageTitle')}</span>
                    </div>
                  ) : (
                    <img 
                      src={img} 
                      alt={`${product.name} - Slide ${idx + 1}`}
                      className={cn(
                        "w-full h-full object-cover object-center transition-transform duration-700", 
                        product.images.length === 1 && "group-hover:scale-105", 
                        product.isSoldOut && "grayscale opacity-80"
                      )}
                      onError={() => {
                        setImageErrors(prev => ({ ...prev, [idx]: true }));
                      }}
                    />
                  )}
                </div>
              ))}
            </div>
          )}
          
          {/* Active Dots Indicator */}
          {product.images.length > 1 && (
            <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5 pointer-events-none z-10">
              {product.images.map((_, idx) => (
                <div 
                  key={idx} 
                  className={cn(
                    "h-1 sm:h-1.5 rounded-full shadow-sm transition-all duration-300",
                    activeImageIndex === idx ? "w-3 sm:w-4 bg-white" : "w-1 sm:w-1.5 bg-white/50"
                  )} 
                />
              ))}
            </div>
          )}

          {/* Sold Out Overlay */}
          {product.isSoldOut && (
            <div className="absolute inset-0 bg-background/20 flex items-center justify-center backdrop-blur-[2px] pointer-events-none z-10">
              <span className="bg-destructive text-destructive-foreground px-4 sm:px-6 py-1.5 sm:py-2 rounded-full font-black tracking-widest text-sm sm:text-lg uppercase rotate-[-12deg] shadow-2xl border-2 sm:border-4 border-dashed border-destructive-foreground">
                {t('productCard.soldOutBadge')}
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-2 sm:p-3.5 flex flex-col flex-1">
          <div className="flex flex-col gap-1.5 sm:gap-3 flex-1">
            <div>
              <h3 className="font-bold text-xs sm:text-base line-clamp-2 leading-tight h-[2.5em]">{product.name}</h3>
            </div>

            {(product.size || product.plus) && (
              <div 
                ref={tagsScrollRef}
                className="flex flex-nowrap gap-1 sm:gap-1.5 text-[9px] sm:text-xs font-medium items-center overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] w-full pointer-events-auto"
              >
                {product.size && (
                  <span className="shrink-0 bg-secondary text-secondary-foreground px-1.5 sm:px-2 py-0.5 sm:py-1 rounded sm:rounded-md leading-tight">
                    {t('productCard.sizePrefix')} {product.size}
                  </span>
                )}
                {product.plus && product.plus.map((p, i) => (
                  <span key={i} className="shrink-0 bg-secondary text-secondary-foreground px-1.5 sm:px-2 py-0.5 sm:py-1 rounded sm:rounded-md leading-tight">
                    {p}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Drawer Product Detail & Purchase Options */}
      <AnimatePresence>
        {isDrawerOpen && (
          <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm" 
              onClick={() => setIsDrawerOpen(false)}
            />
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative z-50 w-full max-w-md sm:max-w-2xl md:max-w-4xl bg-background rounded-t-[2.5rem] sm:rounded-[2rem] shadow-2xl border-t sm:border border-border overflow-hidden flex flex-col max-h-[80vh] sm:max-h-[85vh]"
            >
              {/* Close / Drag Handle */}
              <div className="w-full flex justify-center pt-4 pb-2 shrink-0 bg-background sticky top-0 z-10">
                <div className="w-12 h-1.5 bg-muted rounded-full sm:hidden" />
                <button 
                  onClick={() => setIsDrawerOpen(false)}
                  className="hidden sm:block absolute right-4 top-4 p-2 bg-muted rounded-full hover:bg-muted/80 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              
              <div className="overflow-y-auto px-6 sm:px-8 md:px-10 pb-8 flex flex-col md:flex-row gap-6 md:gap-10 w-full [&::-webkit-scrollbar]:hidden items-center md:items-stretch">
                
                {/* Product Details (Selalu Flex Col) */}
                <div className="flex flex-col items-center gap-5 sm:gap-6 flex-1 w-full">
                  
                  {/* Image Carousel */}
                  {product.images.length > 0 && (
                    <div className="w-2/3 sm:w-1/2 md:w-3/5 max-w-[280px] shrink-0 aspect-[3/4] rounded-2xl overflow-hidden bg-muted shadow-sm border border-border/50 relative">
                      
                      <div 
                        onScroll={handleScroll}
                        className={cn(
                          "absolute inset-0 flex snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]",
                          product.images.length === 1 ? "overflow-x-hidden" : "overflow-x-auto"
                        )}
                      >
                        {product.images.map((img, idx) => (
                          <div key={`modal-${img}-${idx}`} className="w-full h-full shrink-0 snap-center relative bg-muted">
                            <img 
                              src={img} 
                              alt={`${product.name} - Slide ${idx + 1}`}
                              className="w-full h-full object-cover object-center"
                            />
                          </div>
                        ))}
                      </div>

                      {/* Active Dots Indicator */}
                      {product.images.length > 1 && (
                        <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5 pointer-events-none z-10">
                          {product.images.map((_, idx) => (
                            <div 
                              key={`dot-${idx}`} 
                              className={cn(
                                "h-1.5 rounded-full shadow-sm transition-all duration-300",
                                activeImageIndex === idx ? "w-4 bg-white" : "w-1.5 bg-white/50"
                              )} 
                            />
                          ))}
                        </div>
                      )}

                    </div>
                  )}
                  
                  {/* Title & Tags */}
                  <div className="flex flex-col items-center gap-3 sm:gap-4 w-full">
                    <h2 className="text-lg sm:text-2xl font-bold text-center leading-tight">
                      {product.name}
                    </h2>
                    
                    {/* Expanded Tags */}
                    <div className="flex flex-wrap justify-center gap-2 mt-1">
                      {product.size && (
                        <span className="bg-secondary text-secondary-foreground px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium">
                          {t('productCard.sizePrefix')} {product.size}
                        </span>
                      )}
                      {product.plus && product.plus.map((p, i) => (
                        <span key={i} className="bg-secondary text-secondary-foreground px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium text-center">
                          {p}
                        </span>
                      ))}
                      {product.minus && (
                        <span className="bg-destructive/10 text-destructive px-3 py-1.5 rounded-lg border border-destructive/20 text-xs sm:text-sm font-bold text-center">
                          {product.minus}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Separator (Horizontal on Mobile, Vertical on PC) */}
                <div className="w-full h-px md:w-px md:h-auto md:min-h-full bg-border/50 shrink-0" />
                
                {/* Purchase Options */}
                <div className="flex flex-col gap-3 shrink-0 w-full md:w-64 md:justify-center">
                  <p className="text-center md:text-left text-sm font-semibold text-muted-foreground mb-1 md:mb-2">
                    {t('modal.subtitle')}
                  </p>
                  <a 
                    href={waHref}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setIsDrawerOpen(false)}
                    className="flex items-center justify-center gap-2 w-full bg-[#25D366] text-white hover:bg-[#20bd5a] py-3 rounded-2xl font-bold text-sm sm:text-base transition-transform active:scale-95 shadow-md shadow-[#25D366]/20"
                  >
                    <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                    {t('modal.waButton')}
                  </a>
                  {product.shopeeLink && (
                    <a 
                      href={product.shopeeLink}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => setIsDrawerOpen(false)}
                      className="flex items-center justify-center gap-2 w-full bg-[#EE4D2D] text-white hover:bg-[#d74325] py-3 rounded-2xl font-bold text-sm sm:text-base transition-transform active:scale-95 shadow-md shadow-[#EE4D2D]/20"
                    >
                      <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
                      {t('modal.shopeeButton')}
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
