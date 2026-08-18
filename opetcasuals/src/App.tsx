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
    <div className="min-h-screen bg-muted/20 text-foreground font-sans pb-24 selection:bg-primary/30">
      <Toaster theme="system" position="top-center" />
      
      <TopNav />

      <main className="max-w-md mx-auto px-4 py-6 flex flex-col gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-extrabold tracking-tight">{t('home.heroTitle')}</h1>
          <p className="text-muted-foreground mt-1">{t('home.heroSubtitle')}</p>
        </motion.div>

        <div className="flex flex-col gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
