import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, ShoppingBag, ImageOff, Heart } from 'lucide-react';
import type { Product } from '../store/mockData';
import { useState, useEffect } from 'react';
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

  useEffect(() => {
    setImageErrors({});
    setActiveImageIndex(0);
  }, [product.images]);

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
        className="relative bg-card text-card-foreground border-2 border-border/50 rounded-2xl overflow-hidden shadow-sm flex flex-col"
      >
        <div className="relative aspect-[3/4] w-full bg-muted overflow-hidden group">
          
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
              <h3 className="font-bold text-xs sm:text-base line-clamp-2 leading-tight">{product.name}</h3>
            </div>

            {(product.size || product.plus || product.minus) && (
              <div className="flex flex-wrap gap-1 sm:gap-1.5 text-[9px] sm:text-xs font-medium items-start">
                {product.size && (
                  <span className="bg-secondary text-secondary-foreground px-1.5 sm:px-2 py-0.5 sm:py-1 rounded sm:rounded-md truncate max-w-full leading-tight">
                    {t('productCard.sizePrefix')} {product.size}
                  </span>
                )}
                {product.plus && (
                  <span className="bg-secondary text-secondary-foreground px-1.5 sm:px-2 py-0.5 sm:py-1 rounded sm:rounded-md truncate max-w-full leading-tight">
                    {product.plus}
                  </span>
                )}
                {product.minus && (
                  <span className="bg-destructive/10 text-destructive px-1.5 sm:px-2 py-0.5 sm:py-1 rounded sm:rounded-md border border-destructive/20 truncate max-w-full leading-tight font-bold">
                    {product.minus}
                  </span>
                )}
              </div>
            )}
          </div>

          {!product.isSoldOut && (
            <button 
              onClick={() => setIsDrawerOpen(true)}
              className="w-full mt-2.5 sm:mt-4 bg-primary text-primary-foreground hover:brightness-110 active:scale-[0.98] transition-all py-2 sm:py-2.5 rounded-lg sm:rounded-xl font-bold flex items-center justify-center gap-1 sm:gap-1.5 shadow-sm shadow-primary/20 shrink-0 text-[11px] sm:text-sm"
            >
              <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              {t('productCard.buyButton')}
            </button>
          )}
        </div>
      </motion.div>

      {/* Drawer Purchase Options */}
      <AnimatePresence>
        {isDrawerOpen && (
          <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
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
              className="relative z-50 w-full max-w-md bg-background rounded-t-[2.5rem] sm:rounded-[2rem] p-6 pb-12 sm:pb-6 shadow-2xl border-t border-border"
            >
              <div className="w-12 h-1.5 bg-muted mx-auto rounded-full mb-8" />
              
              <h2 className="text-xl font-bold text-center mb-1 line-clamp-2">
                {t('modal.titleTemplate', { productName: product.name })}
              </h2>
              <p className="text-muted-foreground text-center text-sm mb-6 px-4">
                {t('modal.subtitle')}
              </p>
              
              <div className="flex flex-col gap-3">
                <a 
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setIsDrawerOpen(false)}
                  className="flex items-center justify-center gap-3 w-full bg-[#25D366] text-white hover:bg-[#20bd5a] py-3.5 rounded-2xl font-bold text-lg transition-transform active:scale-95"
                >
                  <MessageCircle className="w-5 h-5" />
                  {t('modal.waButton')}
                </a>
                {product.shopeeLink && (
                  <a 
                    href={product.shopeeLink}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setIsDrawerOpen(false)}
                    className="flex items-center justify-center gap-3 w-full bg-[#EE4D2D] text-white hover:bg-[#d74325] py-3.5 rounded-2xl font-bold text-lg transition-transform active:scale-95"
                  >
                    <ShoppingBag className="w-5 h-5" />
                    {t('modal.shopeeButton')}
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
