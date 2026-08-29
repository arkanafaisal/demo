import { ResponsiveModal } from './ResponsiveModal';
import type { Product } from '../store/productStore';
import { ProductDetailInfo } from './ProductDetailInfo';

interface ProductDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product;
  activeImageIndex: number;
  handleScroll: (e: React.UIEvent<HTMLDivElement>) => void;
}

export function ProductDetailModal({ isOpen, onClose, product, activeImageIndex, handleScroll }: ProductDetailModalProps) {

  return (
    <ResponsiveModal 
      isOpen={isOpen} 
      onClose={onClose}
      className="max-w-md sm:max-w-2xl md:max-w-4xl max-h-[80vh] sm:max-h-[85vh]"
    >
      <div className="overflow-y-auto flex-1 px-6 sm:px-8 md:px-10 pt-6 pb-8 flex flex-col w-full [&::-webkit-scrollbar]:hidden items-center min-h-0">
              
              {/* Product Details (Image + Text Side-by-side on PC) */}
              <ProductDetailInfo 
                product={product} 
                activeImageIndex={activeImageIndex} 
                handleScroll={handleScroll} 
                onClose={onClose}
              />
              
            </div>
    </ResponsiveModal>
  );
}
