import { motion } from 'framer-motion';
import { TopNav } from './components/TopNav';
import { ProductCard } from './components/ProductCard';
import { generateMockProducts, type Product } from './store/mockData';
import { useState, useEffect } from 'react';
import { Toaster } from 'sonner';
import { BottomNav } from './components/BottomNav';
import { useTranslation } from 'react-i18next';
import { useThemeStore } from './store/themeStore';

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const { t } = useTranslation();
  const theme = useThemeStore((state) => state.theme);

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

  return (
    <div className="min-h-screen bg-muted/20 text-foreground font-sans pb-24 md:pb-10 selection:bg-primary/30">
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

        <div className="flex flex-col gap-8 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6 lg:gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
