import { cn } from '../lib/utils';
import { useTranslation } from 'react-i18next';
import type { Product } from '../store/productStore';
import { ProductPurchaseOptions } from './ProductPurchaseOptions';
import { useState } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ProductDetailInfoProps {
  product: Product;
  activeImageIndex: number;
  handleScroll: (e: React.UIEvent<HTMLDivElement>) => void;
  onClose?: () => void;
}

export function ProductDetailInfo({ product, activeImageIndex, handleScroll, onClose }: ProductDetailInfoProps) {
  const { t } = useTranslation();
  const [isTabletModalOpen, setIsTabletModalOpen] = useState(false);

  return (
    <div className="flex flex-col md:flex-row items-center md:items-stretch gap-5 sm:gap-6 md:gap-10 flex-1 w-full">
      {/* Image Carousel */}
      {product.images.length > 0 && (
        <div className="w-2/3 sm:w-1/2 md:w-1/2 max-w-[280px] md:max-w-[300px] shrink-0 aspect-[3/4] rounded-2xl overflow-hidden bg-muted shadow-sm border border-border/50 relative">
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
      
      <div className="flex flex-col items-center md:items-start gap-3 sm:gap-4 w-full md:w-1/2 md:py-4 relative">
        <h2 className="text-lg sm:text-2xl md:text-3xl font-bold text-center md:text-left leading-tight">
          {product.name}
        </h2>
        
        {/* Expanded Tags */}
        <div className="flex flex-wrap justify-center md:justify-start gap-2 mt-1 md:mt-2">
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
          {product.minus && product.minus.map((m, i) => (
            <span key={`modal-minus-${i}`} className="bg-destructive/10 text-destructive px-3 py-1.5 rounded-lg border border-destructive/20 text-xs sm:text-sm font-bold text-center">
              {m}
            </span>
          ))}
        </div>
        
        {/* Inline Purchase Options (Mobile & PC) */}
        <div className="w-full mt-2 sm:mt-4 flex flex-col md:hidden lg:flex">
          <div className="w-full h-px bg-border/50 shrink-0 lg:hidden mt-2 mb-4" />
          <ProductPurchaseOptions product={product} onClose={() => onClose && onClose()} />
        </div>

        {/* Tablet Modal Trigger (Visible only on Tablet) */}
        <button 
          onClick={() => setIsTabletModalOpen(true)}
          className="hidden md:flex lg:hidden items-center justify-center w-full max-w-[200px] bg-foreground text-background hover:bg-foreground/90 py-3 mt-6 rounded-2xl font-bold text-sm transition-transform active:scale-95 shadow-md cursor-pointer"
          title="Tampilkan pilihan pembelian"
        >
          {t('modal.purchaseOptionsBtn', 'Purchase Options')}
        </button>

        {/* Localized Layered Modal for Tablet */}
        <AnimatePresence>
          {isTabletModalOpen && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute bottom-0 left-0 right-0 z-20 bg-background/95 backdrop-blur-md border border-border shadow-2xl rounded-2xl p-6 flex-col justify-center hidden md:flex lg:hidden"
            >
              <button 
                onClick={() => setIsTabletModalOpen(false)}
                className="absolute right-4 top-4 p-2 bg-muted rounded-full hover:bg-muted/80 transition-colors cursor-pointer"
                title="Tutup pilihan pembelian"
              >
                <X className="w-4 h-4" />
              </button>
              <h3 className="text-xl font-bold mb-4 text-center">{t('modal.purchaseOptionsTitle')}</h3>
              <ProductPurchaseOptions product={product} onClose={() => { setIsTabletModalOpen(false); onClose && onClose(); }} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
