import { create } from 'zustand';

export interface Product {
  id: string;
  name: string;
  images: string[];
  isWishlisted: boolean;
  isSoldOut: boolean;
  size?: string;
  plus?: string[];
  minus?: string[];
  shopeeLink?: string;
  whatsapp?: string;
  isBroken?: boolean;
  createdAt?: string;
}

// Data statis yang merepresentasikan struktur JSON asli dari backend CMS
const initialProducts: Product[] = [];

interface ProductState {
  products: Product[];
  setProducts: (products: Product[]) => void;
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
}

export const useProductStore = create<ProductState>((set) => ({
  products: initialProducts,
  setProducts: (products) => set({ products }),
  addProduct: (product) => set((state) => ({ products: [product, ...state.products] })),
  updateProduct: (updatedProduct) => set((state) => ({
    products: state.products.map((p) => p.id === updatedProduct.id ? updatedProduct : p)
  })),
  deleteProduct: (id) => set((state) => ({
    products: state.products.filter((p) => p.id !== id)
  }))
}));
