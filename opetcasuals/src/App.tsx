import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Toaster } from 'sonner';
import { Search } from 'lucide-react';
import { Logo } from './components/Logo';
import { BottomNav } from './components/BottomNav';
import { ProductCard } from './components/ProductCard';
import { generateMockProducts, type Product } from './store/mockData';

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    // Generate data dummy menggunakan Faker.js
    const rawProducts = generateMockProducts(12);
    // Sort: Available (false) first, Sold Out (true) last
    const sortedProducts = rawProducts.sort((a, b) => Number(a.isSoldOut) - Number(b.isSoldOut));
    setProducts(sortedProducts);
  }, []);

  return (
    <div className="min-h-screen bg-muted/20 text-foreground font-sans pb-24 selection:bg-primary/30">
      <Toaster theme="system" position="top-center" />
      
      {/* Mobile Navbar */}
      <nav className="border-b border-border bg-background/80 backdrop-blur-xl sticky top-0 z-40">
        <div className="max-w-md mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 font-black text-xl tracking-tight">
            <Logo className="w-10 h-10" />
            <span>OPETCASUALS</span>
          </div>
          <button 
            onClick={() => alert('Fitur pencarian akan segera hadir!')}
            className="p-2 -mr-2 text-muted-foreground hover:text-foreground transition-colors active:scale-95"
          >
            <Search className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-md mx-auto px-4 py-6 flex flex-col gap-6">
        {/* Header Text */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-extrabold tracking-tight">Ready Stock.</h1>
          <p className="text-muted-foreground mt-1">Sepatu hype original harga pelajar, sikat sebelum diambil orang!</p>
        </motion.div>

        {/* Product Feed */}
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
