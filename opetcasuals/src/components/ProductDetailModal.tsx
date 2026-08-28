import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import type { Product } from '../store/mockData';
import { ProductDetailInfo } from './ProductDetailInfo';
import { useScrollLock } from '../hooks/useScrollLock';

interface ProductDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product;
  activeImageIndex: number;
  handleScroll: (e: React.UIEvent<HTMLDivElement>) => void;
}

export function ProductDetailModal({ isOpen, onClose, product, activeImageIndex, handleScroll }: ProductDetailModalProps) {
  useScrollLock(isOpen);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm" 
            onClick={onClose}
          />
          <motion.div 
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ 
              y: "100%",
              transition: { type: "spring", bounce: 0, duration: 0.3 }
            }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            drag="y"
            dragDirectionLock
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 1 }}
            onDragEnd={(_e, info) => {
              if (info.offset.y > 100 || info.velocity.y > 400) {
                onClose();
              }
            }}
            className="relative z-50 w-full max-w-md sm:max-w-2xl md:max-w-4xl bg-background rounded-t-[2.5rem] sm:rounded-[2rem] shadow-2xl border-t-2 sm:border border-foreground/10 dark:border-white/30 sm:dark:border-border overflow-hidden flex flex-col max-h-[80vh] sm:max-h-[85vh]"
          >
            {/* Close / Drag Handle */}
            <div className="w-full flex justify-center pt-4 pb-2 shrink-0 bg-background sticky top-0 z-10">
              <div className="w-12 h-1.5 bg-foreground/20 dark:bg-white/40 rounded-full sm:hidden" />
              <button 
                onClick={onClose}
                className="hidden sm:block absolute right-4 top-4 p-2 bg-muted rounded-full hover:bg-muted/80 transition-colors cursor-pointer"
                title="Tutup"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <div className="overflow-y-auto flex-1 px-6 sm:px-8 md:px-10 pb-8 flex flex-col w-full [&::-webkit-scrollbar]:hidden items-center min-h-0">
              
              {/* Product Details (Image + Text Side-by-side on PC) */}
              <ProductDetailInfo 
                product={product} 
                activeImageIndex={activeImageIndex} 
                handleScroll={handleScroll} 
                onClose={onClose}
              />
              
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
