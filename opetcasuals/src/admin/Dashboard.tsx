import { TopNav } from '../components/TopNav';
import { HeroSection } from '../components/HeroSection';
import { ProductEditModal } from './components/ProductEditModal';
import { ProductCard } from '../components/ProductCard';
import { type Product, useProductStore } from '../store/productStore';
import { useState, useEffect } from 'react';
import { Toaster, toast } from 'sonner';
import { useTranslation } from 'react-i18next';
import { useThemeStore } from '../store/themeStore';
import { useWishlistStore } from '../store/wishlistStore';
import { useUIStore } from '../store/uiStore';
import { Heart, Plus, FileSpreadsheet } from 'lucide-react';
import { api } from '../utils/mockApi';
import { useCmsStore } from '../store/cmsStore';
import { exportProductsToCSV } from '../utils/exportToCSV';

interface DashboardProps {
  onLogout: () => void;
}

export function Dashboard({ onLogout }: DashboardProps) {
  const { t, i18n } = useTranslation();
  const { products, setProducts, addProduct, updateProduct, deleteProduct } = useProductStore();
  const [wishlistSnapshot, setWishlistSnapshot] = useState<string[]>([]);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Hero section state (from CMS store, reactive to language)
  const currentLang = (i18n.language === 'id' || i18n.language === 'en') ? i18n.language : 'id';
  const heroContent = useCmsStore((state) => state.content[currentLang]);
  const setContent = useCmsStore((state) => state.setContent);
  const theme = useThemeStore((state) => state.theme);
  const wishlistedIds = useWishlistStore((state) => state.wishlistedIds);
  const showWishlistOnly = useUIStore((state) => state.showWishlistOnly);
  const selectedTags = useUIStore((state) => state.selectedTags);
  const searchQuery = useUIStore((state) => state.searchQuery);

  // No longer using bulk syncToServer. Each action handles its own API call.

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
  }, [theme]);

  useEffect(() => {
    async function fetchData() {
      const res = await api('cms');
      if (res.success && res.data) {
        if (Array.isArray(res.data.products)) {
          let fetchedProducts = res.data.products;
          
          if (import.meta.env.MODE === 'development') {
            // Check if mocks are already included to prevent duplication
            const { MOCK_PRODUCTS } = await import('../utils/mockData');
            const mockIds = MOCK_PRODUCTS.map(p => p.id);
            fetchedProducts = [
              ...fetchedProducts.filter((p: Product) => !mockIds.includes(p.id)),
              ...MOCK_PRODUCTS
            ];
          } else {
            if (res.data.storeSettings && Object.keys(res.data.storeSettings).length > 0) {
              setContent(res.data.storeSettings);
            }
          }
          
          setProducts(fetchedProducts);
        }
      }
    }
    fetchData();
  }, [setProducts, setContent]);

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

  // Sort products: Available first, Sold last. Then by createdAt descending.
  displayProducts.sort((a, b) => {
    if (a.isSoldOut !== b.isSoldOut) {
      return a.isSoldOut ? 1 : -1;
    }
    const timeA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
    const timeB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
    return timeB - timeA;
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
    } catch (e) { }
    onLogout();
  };

  return (
    <div className="min-h-screen bg-muted/20 text-foreground font-sans pb-10 selection:bg-primary/30 relative">
      <Toaster 
        theme="system" 
        position="top-center"
        toastOptions={{
          classNames: {
            success: '!bg-primary !text-primary-foreground !border-primary',
            error: '!bg-destructive !text-destructive-foreground !border-destructive'
          }
        }}
      />

      <TopNav uniqueTags={uniqueTags} filteredCount={displayProducts.length} isAdminMode={true} onLogout={handleLogout} />

      <main className="max-w-md md:max-w-3xl lg:max-w-6xl mx-auto px-2 sm:px-4 py-4 md:py-8 flex flex-col gap-6 md:gap-10">
        <HeroSection
          subtitle={heroContent.heroSubtitle}
          totalProducts={products.length}
          totalSold={products.filter(p => p.isSoldOut).length}
          totalAvailable={products.filter(p => !p.isSoldOut).length}
          isAdminMode={true}
          onSave={async (newContent: any) => {
            setContent(newContent);
            const res = await api('cms/save', { 
              method: 'POST', 
              data: { storeSettings: newContent } 
            });
            if (res.success) toast.success(t('api.success.saveCms'));
            else toast.error(t(res.message));
          }}
        />

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row justify-center sm:justify-end gap-3 sm:gap-4">
          <button
            onClick={() => exportProductsToCSV(products)}
            className="cursor-pointer flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-full font-bold shadow-lg hover:bg-green-700 hover:shadow-xl hover:-translate-y-0.5 active:scale-95 transition-all w-full sm:w-auto justify-center"
            title="Export ke CSV"
          >
            <FileSpreadsheet className="w-5 h-5" />
            Export Data
          </button>
          
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="cursor-pointer flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full font-bold shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:scale-95 transition-all w-full sm:w-auto justify-center"
          >
            <Plus className="w-5 h-5" />
            {t('admin.dashboard.addProduct')}
          </button>
        </div>

        {/* Product Grid */}
        <div id="products" className="scroll-mt-24">
          {displayProducts.length === 0 ? (
          <div className="py-20 text-center flex flex-col items-center opacity-50">
            {searchQuery ? (
              <>
                <p className="font-bold text-lg">{t('home.searchEmpty')}</p>
                <p className="text-sm mt-2">{t('home.searchEmptyHelp')}</p>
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
              <ProductCard
                key={product.id}
                product={product}
                onEdit={(p) => setEditingProduct(p)}
              />
            ))}
          </div>
        )}
        </div>
      </main>

      <ProductEditModal
        isOpen={!!editingProduct}
        onClose={() => setEditingProduct(null)}
        product={editingProduct}
        mode="edit"
        onSave={async (updatedProduct) => {
          updateProduct(updatedProduct);
          setEditingProduct(null);
          const res = await api(`products/${updatedProduct.id}`, {
            method: 'PUT',
            data: updatedProduct
          });
          if (res.success) toast.success(t('api.success.saveProduct'));
          else toast.error(t(res.message));
        }}
        onDelete={async (id) => {
          deleteProduct(id);
          const res = await api(`products/${id}`, { method: 'DELETE' });
          if (res.success) toast.success(t('api.success.saveProduct'));
          else toast.error(t(res.message));
        }}
      />

      <ProductEditModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        mode="add"
        onSave={async (newProduct) => {
          const loadingId = toast.loading(t('common.saving') || 'Menyimpan...');
          const res = await api('products', {
            method: 'POST',
            data: newProduct
          });
          toast.dismiss(loadingId);
          if (res.success && res.data) {
            addProduct(res.data);
            toast.success(t('api.success.addProduct'));
          } else {
            toast.error(t(res.message) || 'Gagal menyimpan');
          }
        }}
      />
    </div>
  );
}
