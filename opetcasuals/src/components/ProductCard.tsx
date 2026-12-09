import { motion } from 'framer-motion';
import { Heart, ImageOff, Pencil } from 'lucide-react';
import type { Product } from '../store/productStore';
import { useState, useEffect, useRef } from 'react';
import { cn } from '../lib/utils';
import { useTranslation } from 'react-i18next';
import { useWishlistStore } from '../store/wishlistStore';
import { ProductDetailModal } from './ProductDetailModal';

interface ProductCardProps {
  product: Product;
  onEdit?: (product: Product) => void;
}

export function ProductCard({ product, onEdit }: ProductCardProps) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(() => {
    return window.location.hash === `#/product/${product.id}`;
  });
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
    let pauseTimeout: ReturnType<typeof setTimeout>;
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

  return (
    <>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        onClick={() => !product.isBroken && setIsDrawerOpen(true)}
        className={cn("relative bg-card dark:bg-muted/10 text-card-foreground border border-muted-foreground/20 hover:border-muted-foreground/40 shadow-sm transition-all duration-300 rounded-2xl overflow-hidden flex flex-col group", !product.isBroken && "hover:-translate-y-1 hover:shadow-md cursor-pointer", product.isBroken && "opacity-75 grayscale-[50%]")}
        title={product.isBroken ? "Sepatu tidak tersedia" : `Lihat detail sepatu: ${product.name}`}
      >
        <div className="relative aspect-[3/4] w-full bg-muted overflow-hidden">
          
          {/* Edit Button (Admin Mode Only) */}
          {onEdit && (
            <button
              onClick={(e) => { e.stopPropagation(); onEdit(product); }}
              className="absolute top-3 left-3 sm:top-4 sm:left-4 z-20 p-2 sm:p-2.5 rounded-full bg-primary/90 text-primary-foreground shadow-lg transition-all hover:scale-110 active:scale-95 cursor-pointer"
              title="Edit Produk"
            >
              <Pencil className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          )}

          {/* Heart Button */}
          <button 
            onClick={(e) => { e.stopPropagation(); toggleWishlist(product.id); }}
            className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 p-2 sm:p-2.5 rounded-full bg-background/50 backdrop-blur-md shadow-sm border border-border/20 transition-all hover:scale-110 active:scale-95 cursor-pointer"
            title={wishlisted ? "Hapus dari Favorit" : "Simpan ke Favorit"}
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
          {!product.isBroken && product.images.length > 1 && (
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
          {!product.isBroken && product.isSoldOut && (
            <div className="absolute inset-0 bg-background/20 flex items-center justify-center backdrop-blur-[2px] pointer-events-none z-10">
              <span className="bg-destructive text-destructive-foreground px-4 sm:px-6 py-1.5 sm:py-2 rounded-full font-black tracking-widest text-sm sm:text-lg uppercase rotate-[-12deg] shadow-2xl border-2 sm:border-4 border-dashed border-destructive-foreground">
                {t('productCard.soldOutBadge')}
              </span>
            </div>
          )}

          {/* Broken Overlay */}
          {product.isBroken && (
            <div className="absolute inset-0 bg-background/60 flex items-center justify-center backdrop-blur-[1px] pointer-events-none z-10">
              <span className="bg-muted text-muted-foreground px-3 sm:px-4 py-1 sm:py-1.5 rounded-xl font-black tracking-widest text-xs sm:text-sm uppercase shadow-xl border-2 border-dashed border-muted-foreground/50 text-center leading-tight">
                {t('productCard.unavailableBadge')}
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-2 sm:p-3.5 flex flex-col flex-1">
          {product.isBroken ? (
            <div className="flex flex-col flex-1 items-center justify-center text-center">
              <p className="text-[10px] sm:text-xs font-semibold text-muted-foreground leading-snug">
                {t('productCard.itemDeleted')}
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-1.5 sm:gap-3 flex-1">
              <div>
                <h3 className="font-bold text-xs sm:text-base line-clamp-2 leading-tight h-[2.5em]">{product.name}</h3>
              </div>

            {(product.size || product.plus || product.minus) && (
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
                  <span key={`plus-${i}`} className="shrink-0 bg-secondary text-secondary-foreground px-1.5 sm:px-2 py-0.5 sm:py-1 rounded sm:rounded-md leading-tight">
                    {p}
                  </span>
                ))}
                {product.minus && product.minus.map((m, i) => (
                  <span key={`minus-${i}`} className="shrink-0 bg-destructive/10 text-destructive px-1.5 sm:px-2 py-0.5 sm:py-1 rounded sm:rounded-md border border-destructive/20 leading-tight font-bold">
                    {m}
                  </span>
                ))}
              </div>
            )}
          </div>
          )}
        </div>
      </motion.div>

      {/* Drawer Product Detail & Purchase Options */}
      <ProductDetailModal
        isOpen={isDrawerOpen}
        onClose={() => {
          setIsDrawerOpen(false);
          if (window.location.hash.startsWith('#/product/')) {
            window.history.replaceState({}, '', import.meta.env.BASE_URL);
          }
        }}
        product={product}
        activeImageIndex={activeImageIndex}
        handleScroll={handleScroll}
      />
    </>
  );
}
