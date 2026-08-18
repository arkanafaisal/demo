import { motion } from 'framer-motion';
import { TopNav } from './components/TopNav';
import { ProductCard } from './components/ProductCard';
import { generateMockProducts, type Product } from './store/mockData';
import { useState, useEffect } from 'react';
import { Toaster } from 'sonner';
import { useTranslation } from 'react-i18next';
import { useThemeStore } from './store/themeStore';
import { useWishlistStore } from './store/wishlistStore';
import { Heart } from 'lucide-react';
import { cn } from './lib/utils';

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filterMode, setFilterMode] = useState<'all' | 'wishlist'>('all');
  
  const { t } = useTranslation();
  const theme = useThemeStore((state) => state.theme);
  const wishlistedIds = useWishlistStore(state => state.wishlistedIds);

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
  }, [theme]);

  useEffect(() => {
    const rawProducts = generateMockProducts(15);
    const sortedProducts = rawProducts.sort((a, b) => Number(a.isSoldOut) - Number(b.isSoldOut));
    setProducts(sortedProducts);
  }, []);

  const displayProducts = filterMode === 'all' 
    ? products 
    : products.filter(p => wishlistedIds.includes(p.id));

  return (
    <div className="min-h-screen bg-muted/20 text-foreground font-sans pb-10 selection:bg-primary/30">
      <Toaster theme="system" position="top-center" />
      
      <TopNav />

      <main className="max-w-md md:max-w-3xl lg:max-w-6xl mx-auto px-4 py-6 md:py-10 flex flex-col gap-6 md:gap-10">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:text-center md:py-4"
        >
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight">{t('home.heroTitle')}</h1>
          <p className="text-muted-foreground mt-1 md:text-lg md:mt-3 max-w-xl md:mx-auto">{t('home.heroSubtitle')}</p>
        </motion.div>

        {/* Filter Toolbar */}
        <div className="flex items-center bg-background p-1.5 rounded-2xl shadow-sm border border-border w-fit md:mx-auto">
          <button 
            onClick={() => setFilterMode('all')}
            className={cn(
              "px-5 py-2.5 rounded-xl text-sm font-bold transition-all", 
              filterMode === 'all' ? "bg-primary text-primary-foreground shadow-md" : "text-muted-foreground hover:bg-muted"
            )}
          >
            {t('home.filterAll')}
          </button>
          <button 
            onClick={() => setFilterMode('wishlist')}
            className={cn(
              "px-5 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-2", 
              filterMode === 'wishlist' ? "bg-destructive text-destructive-foreground shadow-md" : "text-muted-foreground hover:bg-muted"
            )}
          >
            <Heart className={cn("w-4 h-4", filterMode === 'wishlist' && "fill-current")} />
            {t('home.filterFav')} ({wishlistedIds.length})
          </button>
        </div>

        {/* Product Grid */}
        {displayProducts.length === 0 ? (
          <div className="py-20 text-center flex flex-col items-center opacity-50">
            <Heart className="w-16 h-16 mb-4 text-muted-foreground" />
            <p className="font-bold text-lg">{t('home.emptyFav')}</p>
          </div>
        ) : (
          <div className="flex flex-col gap-8 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6 lg:gap-8">
            {displayProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
