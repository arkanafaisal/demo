import type { ApiResponse } from './api';
import { MOCK_PRODUCTS } from './mockData';

interface ApiOptions extends RequestInit {
  data?: any;
}

const SESSION_KEY = 'opet_demo_admin_session';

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

  return {
    success: false,
    error: 'api.error.notFound',
    message: 'api.error.notFound',
    status: 404,
  };
};
