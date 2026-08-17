import { motion, AnimatePresence } from 'framer-motion';
import { Ruler, AlertCircle, Package2, MessageCircle, ShoppingBag } from 'lucide-react';
import type { Product } from '../store/mockData';
import { useState } from 'react';
import { cn } from '../lib/utils';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const formatRupiah = (price: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(price);
  };

  return (
    <>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        className="relative bg-card text-card-foreground border-2 border-border/50 rounded-3xl overflow-hidden shadow-sm flex flex-col"
      >
        {/* Image Container */}
        <div className="relative aspect-[4/3] w-full bg-muted overflow-hidden">
          <img 
            src={product.image} 
            alt={product.name}
            className={cn("w-full h-full object-cover transition-transform duration-700 hover:scale-105", product.isSoldOut && "grayscale opacity-80")}
          />
          {product.isSoldOut && (
            <div className="absolute inset-0 bg-background/20 flex items-center justify-center backdrop-blur-[2px]">
              <span className="bg-destructive text-destructive-foreground px-6 py-2 rounded-full font-black tracking-widest text-lg uppercase rotate-[-12deg] shadow-2xl border-4 border-dashed border-destructive-foreground">
                SOLD OUT
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col gap-4">
          <div>
            <h3 className="font-bold text-xl line-clamp-1">{product.name}</h3>
            <p className="text-primary font-black text-2xl mt-1">{formatRupiah(product.price)}</p>
          </div>

          {/* 4 Pillars Badges (Information without clicking) */}
          <div className="grid grid-cols-2 gap-2 text-xs font-medium">
            <div className="flex items-center gap-2 bg-secondary text-secondary-foreground p-2.5 rounded-xl">
              <Ruler className="w-4 h-4 shrink-0 opacity-70" />
              <span className="truncate">Size {product.size}</span>
            </div>
            <div className="flex items-center gap-2 bg-secondary text-secondary-foreground p-2.5 rounded-xl">
              <Package2 className="w-4 h-4 shrink-0 opacity-70" />
              <span className="truncate">{product.inclusions}</span>
            </div>
            <div className="flex items-center gap-2 bg-destructive/10 text-destructive p-2.5 rounded-xl col-span-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span className="truncate">Kondisi: {product.condition}</span>
            </div>
          </div>

          {/* Action Button */}
          {!product.isSoldOut && (
            <button 
              onClick={() => setIsDrawerOpen(true)}
              className="w-full mt-2 bg-primary text-primary-foreground hover:brightness-110 active:scale-[0.98] transition-all py-3.5 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary/20"
            >
              <ShoppingBag className="w-5 h-5" />
              Beli Sekarang
            </button>
          )}
        </div>
      </motion.div>

      {/* Custom Bottom Drawer Simulation */}
      <AnimatePresence>
        {isDrawerOpen && (
          <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm" 
              onClick={() => setIsDrawerOpen(false)}
            />
            {/* Drawer Sheet */}
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative z-50 w-full max-w-md bg-background rounded-t-[2.5rem] sm:rounded-[2rem] p-6 pb-12 sm:pb-6 shadow-2xl border-t border-border"
            >
              <div className="w-12 h-1.5 bg-muted mx-auto rounded-full mb-8" />
              
              <h2 className="text-2xl font-bold text-center mb-2">Pilih Metode Pembelian</h2>
              <p className="text-muted-foreground text-center mb-8 px-4">Anda akan dialihkan ke platform yang dipilih untuk transaksi {product.name}.</p>
              
              <div className="flex flex-col gap-3">
                <a 
                  href={`https://wa.me/6281234567890?text=Halo OpetCasuals, saya mau beli ${product.name} (Size ${product.size}) seharga ${formatRupiah(product.price)}. Masih ada?`}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setIsDrawerOpen(false)}
                  className="flex items-center justify-center gap-3 w-full bg-[#25D366] text-white hover:bg-[#20bd5a] py-4 rounded-2xl font-bold text-lg transition-transform active:scale-95"
                >
                  <MessageCircle className="w-6 h-6" />
                  Chat WhatsApp (Cepat)
                </a>
                <button 
                  onClick={() => {
                    alert('Di dunia nyata, ini akan redirect ke link produk Shopee.');
                    setIsDrawerOpen(false);
                  }}
                  className="flex items-center justify-center gap-3 w-full bg-[#EE4D2D] text-white hover:bg-[#d74325] py-4 rounded-2xl font-bold text-lg transition-transform active:scale-95"
                >
                  <ShoppingBag className="w-6 h-6" />
                  Checkout via Shopee
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
