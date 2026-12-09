import type { ApiResponse } from './api';
import { MOCK_PRODUCTS } from './mockData';
import type { Product } from '../store/productStore';

interface ApiOptions extends RequestInit {
  data?: any;
}

const SESSION_KEY = 'opet_demo_admin_session';
const SETTINGS_KEY = 'opet_demo_settings';
const PRODUCTS_KEY = 'opet_demo_products';
const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=600&auto=format&fit=crop';

const readProducts = (): Product[] => {
  try {
    const raw = localStorage.getItem(PRODUCTS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // Re-seed if stored JSON is invalid
  }
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(MOCK_PRODUCTS));
  return [...MOCK_PRODUCTS];
};

const writeProducts = (products: Product[]) => {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
};

const readSettings = (): Record<string, any> => {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // Ignore storage parse errors
  }
  return {};
};

export const api = async <T = any>(endpoint: string, options: ApiOptions = {}): Promise<ApiResponse<T>> => {
  const cleanEndpoint = endpoint.split('?')[0].replace(/^\/|\/$/g, '');
  const method = (options.method || 'GET').toUpperCase();

  if (cleanEndpoint === 'cms' && method === 'GET') {
    return {
      success: true,
      data: {
        products: readProducts(),
        storeSettings: readSettings(),
      } as T,
      message: 'api.success.fetchCms',
      status: 200,
    };
  }

  if (cleanEndpoint === 'verify' && method === 'GET') {
    if (localStorage.getItem(SESSION_KEY) === '1') {
      return {
        success: true,
        data: { authenticated: true } as T,
        message: 'api.success.generic',
        status: 200,
      };
    }
    return {
      success: false,
      error: 'api.error.authSession',
      message: 'api.error.authSession',
      status: 401,
    };
  }

  if (cleanEndpoint === 'login' && method === 'POST') {
    if (!options.data?.username || !options.data?.password) {
      return {
        success: false,
        error: 'api.error.loginPassword',
        message: 'api.error.loginPassword',
        status: 401,
      };
    }
    localStorage.setItem(SESSION_KEY, '1');
    return {
      success: true,
      data: { ok: true } as T,
      message: 'api.success.login',
      status: 200,
    };
  }

  if (cleanEndpoint === 'logout' && method === 'POST') {
    localStorage.removeItem(SESSION_KEY);
    return {
      success: true,
      data: null as T,
      message: 'api.success.generic',
      status: 200,
    };
  }

  if (cleanEndpoint === 'cms/save' && method === 'POST') {
    const updated = { ...readSettings(), ...(options.data || {}) };
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(updated));
    return {
      success: true,
      data: updated as T,
      message: 'api.success.saveCms',
      status: 200,
    };
  }

  if (cleanEndpoint === 'upload' && method === 'POST') {
    const pool = MOCK_PRODUCTS.flatMap((p) => p.images).filter(Boolean);
    const randomUrl = pool[Math.floor(Math.random() * pool.length)] || FALLBACK_IMAGE;
    return {
      success: true,
      data: { url: randomUrl } as T,
      message: 'api.success.upload',
      status: 200,
    };
  }

  if (cleanEndpoint === 'products' && method === 'POST') {
    const products = readProducts();
    const id = typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `prod-${Date.now()}`;
    const created: Product = {
      ...options.data,
      id,
      createdAt: new Date().toISOString(),
    };
    writeProducts([created, ...products]);
    return {
      success: true,
      data: created as T,
      message: 'api.success.addProduct',
      status: 200,
    };
  }

  if (cleanEndpoint.startsWith('products/') && method === 'PUT') {
    const id = cleanEndpoint.slice('products/'.length);
    const products = readProducts();
    const updated = { ...options.data, id } as Product;
    writeProducts(products.map((p) => (p.id === id ? { ...p, ...updated } : p)));
    return {
      success: true,
      data: updated as T,
      message: 'api.success.saveProduct',
      status: 200,
    };
  }

  if (cleanEndpoint.startsWith('products/') && method === 'DELETE') {
    const id = cleanEndpoint.slice('products/'.length);
    const products = readProducts();
    writeProducts(products.filter((p) => p.id !== id));
    return {
      success: true,
      data: null as T,
      message: 'api.success.saveProduct',
      status: 200,
    };
  }

  return {
    success: false,
    error: 'api.error.notFound',
    message: 'api.error.notFound',
    status: 404,
  };
};
