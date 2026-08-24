import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import type { Product } from '../store/mockData';
import { ProductDetailInfo } from './ProductDetailInfo';
import { ProductPurchaseOptions } from './ProductPurchaseOptions';
import { useState } from 'react';

interface ProductDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product;
  activeImageIndex: number;
  handleScroll: (e: React.UIEvent<HTMLDivElement>) => void;
}

export function ProductDetailModal({ isOpen, onClose, product, activeImageIndex, handleScroll }: ProductDetailModalProps) {
  const [isPurchaseModalOpen, setIsPurchaseModalOpen] = useState(false);

  const handleClose = () => {
    setIsPurchaseModalOpen(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm" 
            onClick={handleClose}
          />
          <motion.div 
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="relative z-50 w-full max-w-md sm:max-w-2xl md:max-w-4xl bg-background rounded-t-[2.5rem] sm:rounded-[2rem] shadow-2xl border-t sm:border border-border dark:border-white/20 sm:dark:border-border overflow-hidden flex flex-col max-h-[80vh] sm:max-h-[85vh]"
          >
            {/* Close / Drag Handle */}
            <div className="w-full flex justify-center pt-4 pb-2 shrink-0 bg-background sticky top-0 z-10">
              <div className="w-12 h-1.5 bg-muted rounded-full sm:hidden" />
              <button 
                onClick={handleClose}
                className="hidden sm:block absolute right-4 top-4 p-2 bg-muted rounded-full hover:bg-muted/80 transition-colors"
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
                onOpenPurchaseModal={() => setIsPurchaseModalOpen(true)}
              />

              {/* Separator (Mobile only) */}
              <div className="w-full h-px bg-border/50 shrink-0 md:hidden mt-6 mb-6" />
              
              {/* Purchase Options (Mobile only) */}
              <div className="w-full md:hidden">
                <ProductPurchaseOptions 
                  product={product} 
                  onClose={handleClose} 
                />
              </div>
              
            </div>

            {/* Layered Purchase Modal for PC */}
            <AnimatePresence>
              {isPurchaseModalOpen && (
                <div className="absolute inset-0 z-50 hidden md:flex items-center justify-center p-4">
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-background/80 backdrop-blur-sm" 
                    onClick={() => setIsPurchaseModalOpen(false)}
                  />
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 10 }}
                    className="relative z-10 w-full max-w-sm bg-card border border-border shadow-2xl rounded-3xl p-6 flex flex-col"
                  >
                    <button 
                      onClick={() => setIsPurchaseModalOpen(false)}
                      className="absolute right-4 top-4 p-2 bg-muted rounded-full hover:bg-muted/80 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <h3 className="text-xl font-bold mb-6 text-center">Purchase Options</h3>
                    <ProductPurchaseOptions 
                      product={product} 
                      onClose={handleClose} 
                    />
                  </motion.div>
                </div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
