import { cn } from '../lib/utils';
import { useTranslation } from 'react-i18next';
import type { Product } from '../store/mockData';

interface ProductDetailInfoProps {
  product: Product;
  activeImageIndex: number;
  handleScroll: (e: React.UIEvent<HTMLDivElement>) => void;
}

export function ProductDetailInfo({ product, activeImageIndex, handleScroll }: ProductDetailInfoProps) {
  const { t } = useTranslation();

  return (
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
  );
}
