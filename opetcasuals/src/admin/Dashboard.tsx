import { TopNav } from '../components/TopNav';
import { HeroSection } from '../components/HeroSection';
import { ProductCard } from '../components/ProductCard';
import { generateMockProducts, type Product } from '../store/mockData';
import { useState, useEffect } from 'react';
import { Toaster } from 'sonner';
import { useTranslation } from 'react-i18next';
import { useThemeStore } from '../store/themeStore';
import { useWishlistStore } from '../store/wishlistStore';
import { useUIStore } from '../store/uiStore';
import { Heart } from 'lucide-react';
import { api } from '../utils/api';

interface DashboardProps {
  onLogout: () => void;
}

export function Dashboard({ onLogout }: DashboardProps) {
  const { t } = useTranslation();
  const [products, setProducts] = useState<Product[]>([]);
  const [wishlistSnapshot, setWishlistSnapshot] = useState<string[]>([]);
  
  // Hero section state
  const [heroTitle, setHeroTitle] = useState(t('home.heroTitle') as string);
  const [heroSubtitle, setHeroSubtitle] = useState(t('home.heroSubtitle') as string);
  const theme = useThemeStore((state) => state.theme);
  const wishlistedIds = useWishlistStore((state) => state.wishlistedIds);
  const showWishlistOnly = useUIStore((state) => state.showWishlistOnly);
  const selectedTags = useUIStore((state) => state.selectedTags);
  const searchQuery = useUIStore((state) => state.searchQuery);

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

  useEffect(() => {
    if (showWishlistOnly) {
      setWishlistSnapshot(wishlistedIds);
    }
  }, [showWishlistOnly]);

  const uniqueTags = Array.from(new Set(products.flatMap(p => p.plus || []))).sort();

  let displayProducts = products.filter(p => {
    // 1. Filter by Wishlist if active
    if (showWishlistOnly && !wishlistSnapshot.includes(p.id)) {
      return false;
    }

    // 2. Filter by Tags (ANY tag matches = OR logic)
    if (selectedTags.length > 0) {
      const hasAnyTag = selectedTags.some(tag => p.plus?.includes(tag));
      if (!hasAnyTag) return false;
    }
    
    // 3. Filter by Search Query
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      // Search in name, size, plus tags, and minus tags
      const matchName = p.name.toLowerCase().includes(q);
      const matchSize = p.size?.toLowerCase().includes(q);
      const matchPlus = p.plus?.some(tag => tag.toLowerCase().includes(q));
      const matchMinus = p.minus?.some(tag => tag.toLowerCase().includes(q));
      
      if (!matchName && !matchSize && !matchPlus && !matchMinus) {
        return false;
      }
    }
    
    return true;
  });

  if (showWishlistOnly && searchQuery.trim() === '' && selectedTags.length === 0) {
    const validIds = products.map(p => p.id);
    const brokenIds = wishlistSnapshot.filter(id => !validIds.includes(id));
    
    if (brokenIds.length > 0) {
      const brokenProducts: Product[] = brokenIds.map(id => ({
        id,
        name: t('productCard.itemNotFound') || "Item Not Found",
        images: [],
        isWishlisted: true,
        isSoldOut: false,
        isBroken: true
      }));
      
      displayProducts = [...displayProducts, ...brokenProducts];
    }
  }

  const handleLogout = async () => {
    try {
      await api('logout', { method: 'POST' });
    } catch (e) {}
    onLogout();
  };

  return (
    <div className="min-h-screen bg-muted/20 text-foreground font-sans pb-10 selection:bg-primary/30 relative">
      <Toaster theme="system" position="top-center" />
      
      <TopNav uniqueTags={uniqueTags} filteredCount={displayProducts.length} isAdminMode={true} onLogout={handleLogout} />

      <main className="max-w-md md:max-w-3xl lg:max-w-6xl mx-auto px-2 sm:px-4 py-4 md:py-8 flex flex-col gap-6 md:gap-10">
        <HeroSection 
          title={heroTitle}
          subtitle={heroSubtitle}
          isAdminMode={true}
          onSave={(newTitle, newSubtitle) => {
            setHeroTitle(newTitle);
            setHeroSubtitle(newSubtitle);
          }}
        />

        {/* Product Grid */}
        {displayProducts.length === 0 ? (
          <div className="py-20 text-center flex flex-col items-center opacity-50">
            {searchQuery ? (
              <>
                <p className="font-bold text-lg">Pencarian tidak ditemukan</p>
                <p className="text-sm mt-2">Coba kata kunci lain atau hapus filter</p>
              </>
            ) : (
              <>
                <Heart className="w-16 h-16 mb-4 text-muted-foreground" />
                <p className="font-bold text-lg">{t('home.emptyFav')}</p>
              </>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3 md:gap-4 lg:gap-6">
            {displayProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
