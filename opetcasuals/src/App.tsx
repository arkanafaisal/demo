import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Toaster } from 'sonner';
import { TopNav } from './components/TopNav';
import { BottomNav } from './components/BottomNav';
import { ProductCard } from './components/ProductCard';
import { generateMockProducts, type Product } from './store/mockData';

import { siteConfig } from './config/site';

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);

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
          <h1 className="text-3xl font-extrabold tracking-tight">{siteConfig.home.heroTitle}</h1>
          <p className="text-muted-foreground mt-1">{siteConfig.home.heroSubtitle}</p>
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
