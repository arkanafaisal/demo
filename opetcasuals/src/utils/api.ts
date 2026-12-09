const BASE_URL = import.meta.env.VITE_API_URL || '/api';

interface ApiOptions extends RequestInit {
  data?: any;
}

export type ApiResponse<T> = 
  | { success: true; data: T; message: string; status: number }
  | { success: false; error: string; message: string; status: number };

const getStatusMessage = (status: number, endpoint: string, method: string): string => {
  const cleanEndpoint = endpoint.split('?')[0].replace(/^\/|\/$/g, '');
  
  if (status === 429) return 'api.error.rateLimit';
  if (status === 404) return 'api.error.notFound';

  if (cleanEndpoint === 'login') {
    if (status === 401) return 'api.error.loginPassword';
    if (status === 200) return 'api.success.login';
    if (status >= 500) return 'api.error.loginServer';
  }

  if (cleanEndpoint === 'cms/save') {
    if (status === 200) return 'api.success.saveCms';
    if (status === 401 || status === 403) return 'api.error.authSession';
    if (status >= 500) return 'api.error.saveCmsServer';
  }

  if (cleanEndpoint === 'cms' && method === 'GET') {
    if (status === 200) return 'api.success.fetchCms';
    if (status >= 500) return 'api.error.fetchCmsServer';
  }

  if (cleanEndpoint === 'upload') {
    if (status === 200) return 'api.success.upload';
    if (status === 401 || status === 403) return 'api.error.authSession';
    if (status === 400) return 'api.error.uploadFormat';
    if (status >= 500) return 'api.error.uploadServer';
  }

  if (status === 401 || status === 403) return 'api.error.authError';
  if (status >= 500) return 'api.error.serverError';
  if (status >= 400) return 'api.error.badRequest';
  if (status >= 200 && status < 300) return 'api.success.generic';
  
  return 'api.error.unknown';
};

export const api = async <T = any>(endpoint: string, options: ApiOptions = {}): Promise<ApiResponse<T>> => {
  const { data, headers, ...customConfig } = options;
  const url = `${BASE_URL}/${endpoint}`;
  const method = (customConfig.method || 'GET').toUpperCase();
  
  // Intercept mutating requests in development mode
  if (import.meta.env.MODE === 'development' && method !== 'GET' && endpoint !== 'login') {
    console.warn(`[DEV MODE] Intercepted ${method} request to ${endpoint}`);
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if (endpoint === 'upload') {
      return { 
        success: true, 
        data: { url: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=600&auto=format&fit=crop' }, 
        message: 'api.success.upload', 
        status: 200 
      } as any;
    }
    
    return { success: true, data: null, message: 'api.success.generic', status: 200 } as any;
  }
  
  const config: RequestInit = {
    ...customConfig,
    headers: { ...headers },
    credentials: 'include' 
  };

  if (data) {
    if (data instanceof FormData) {
      config.body = data;
    } else {
      config.body = JSON.stringify(data);
      config.headers = {
        ...config.headers,
        'Content-Type': 'application/json'
      };
    }
  }

  try {
    const response = await fetch(url, config);
    const status = response.status;
    let responseData;
    
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      responseData = await response.json();
    } else {
      responseData = await response.text();
    }

    const message = getStatusMessage(status, endpoint, method);

    if (response.ok) {
      return {
        success: true,
        data: (typeof responseData === 'object' && responseData !== null && 'success' in responseData && 'token' in responseData) 
          ? responseData 
          : responseData as T,
        message,
        status
      };
    }

    let errorCode = responseData?.error || responseData?.message || message;
    
    // Map specific backend errors to i18n keys
    if (errorCode === 'err_no_file') errorCode = 'api.error.uploadNoFile';
    if (errorCode === 'err_too_large') errorCode = 'api.error.uploadTooLarge';
    if (errorCode === 'err_format_invalid') errorCode = 'api.error.uploadFormat';

    return {
      success: false,
      error: errorCode,
      message: errorCode, // Use the specific error key instead of the generic one if available
      status
    };
  } catch (err: any) {
    return {
      success: false,
      error: err.message,
      message: 'api.error.network',
      status: 500
    };
  }
};
