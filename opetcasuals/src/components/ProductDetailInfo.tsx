import { cn } from '../lib/utils';
import { useTranslation } from 'react-i18next';
import type { Product } from '../store/mockData';

interface ProductDetailInfoProps {
  product: Product;
  activeImageIndex: number;
  handleScroll: (e: React.UIEvent<HTMLDivElement>) => void;
  onOpenPurchaseModal?: () => void;
}

export function ProductDetailInfo({ product, activeImageIndex, handleScroll, onOpenPurchaseModal }: ProductDetailInfoProps) {
  const { t } = useTranslation();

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
      
      {/* Title & Tags */}
      <div className="flex flex-col items-center md:items-start gap-3 sm:gap-4 w-full md:w-1/2 md:py-4">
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
          {product.minus && (
            <span className="bg-destructive/10 text-destructive px-3 py-1.5 rounded-lg border border-destructive/20 text-xs sm:text-sm font-bold text-center">
              {product.minus}
            </span>
          )}
        </div>
        
        {/* Purchase Options Trigger (PC only) */}
        {onOpenPurchaseModal && (
          <button 
            onClick={onOpenPurchaseModal}
            className="hidden md:flex items-center justify-center w-full max-w-[200px] bg-foreground text-background hover:bg-foreground/90 py-3 mt-6 rounded-2xl font-bold text-sm transition-transform active:scale-95 shadow-md"
          >
            {t('modal.purchaseOptionsBtn', 'Purchase Options')}
          </button>
        )}
      </div>
    </div>
  );
}
