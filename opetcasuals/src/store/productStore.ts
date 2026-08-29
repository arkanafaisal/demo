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
}

// Data statis yang merepresentasikan struktur JSON asli dari backend CMS
const initialProducts: Product[] = [
  {
    id: "prod-001",
    name: "Nike Air Force 1 '07 White",
    images: ["https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=800&h=800&fit=crop&q=80"],
    isWishlisted: false,
    isSoldOut: false,
    size: "42",
    plus: ["Original Box", "Good Condition", "Cleaned"],
    minus: ["Slight Heel Drag"],
    shopeeLink: "https://shopee.co.id",
    whatsapp: "6289510504341"
  },
  {
    id: "prod-002",
    name: "Adidas Samba OG Core Black",
    images: ["https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=800&h=800&fit=crop&q=80"],
    isWishlisted: false,
    isSoldOut: true,
    size: "40",
    plus: ["No Yellowing", "VNDS"],
    minus: ["Replacement Box"],
    whatsapp: "6289510504341"
  },
  {
    id: "prod-003",
    name: "New Balance 550 White Green",
    images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop&q=80"],
    isWishlisted: false,
    isSoldOut: false,
    size: "44",
    plus: ["Brand New", "Original Box", "Receipt"],
    shopeeLink: "https://shopee.co.id",
  }
];

interface ProductState {
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
}

export const useProductStore = create<ProductState>((set) => ({
  products: initialProducts,
  addProduct: (product) => set((state) => ({ products: [product, ...state.products] })),
  updateProduct: (updatedProduct) => set((state) => ({
    products: state.products.map((p) => p.id === updatedProduct.id ? updatedProduct : p)
  })),
  deleteProduct: (id) => set((state) => ({
    products: state.products.filter((p) => p.id !== id)
  }))
}));
