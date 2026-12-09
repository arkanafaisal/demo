import type { ApiResponse } from './api';
import { MOCK_PRODUCTS } from './mockData';

interface ApiOptions extends RequestInit {
  data?: any;
}

export const api = async <T = any>(endpoint: string, options: ApiOptions = {}): Promise<ApiResponse<T>> => {
  const cleanEndpoint = endpoint.split('?')[0].replace(/^\/|\/$/g, '');
  const method = (options.method || 'GET').toUpperCase();

  if (cleanEndpoint === 'cms' && method === 'GET') {
    return {
      success: true,
      data: {
        products: MOCK_PRODUCTS,
        storeSettings: {},
      } as T,
      message: 'api.success.fetchCms',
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

