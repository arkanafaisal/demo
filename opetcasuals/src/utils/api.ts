const BASE_URL = import.meta.env.VITE_API_URL || '/api';

interface ApiOptions extends RequestInit {
  data?: any;
}

export type ApiResponse<T> = 
  | { success: true; data: T; message: string; status: number }
  | { success: false; error: string; message: string; status: number };

const getStatusMessage = (status: number, endpoint: string, method: string): string => {
  const cleanEndpoint = endpoint.split('?')[0].replace(/^\/|\/$/g, ''); // hapus slash awalan/akhiran
  
  if (status === 429) return 'Terlalu banyak permintaan, harap tunggu sebentar (Rate Limit).';
  if (status === 404) return `Data atau URL tidak ditemukan pada endpoint: ${cleanEndpoint}.`;

  if (cleanEndpoint === 'login') {
    if (status === 401) return 'Password salah.';
    if (status === 200) return 'Berhasil login.';
    if (status >= 500) return 'Gagal login, terjadi kesalahan pada server.';
  }

  if (cleanEndpoint === 'cms/save') {
    if (status === 200) return 'Berhasil menyimpan pengaturan CMS.';
    if (status === 401 || status === 403) return 'Sesi Anda habis, silakan login kembali.';
    if (status >= 500) return 'Gagal menyimpan pengaturan CMS, server error.';
  }

  if (cleanEndpoint === 'cms' && method === 'GET') {
    if (status === 200) return 'Berhasil mengambil data CMS.';
    if (status >= 500) return 'Gagal memuat data CMS dari server.';
  }

  if (cleanEndpoint === 'upload') {
    if (status === 200) return 'Berhasil mengupload gambar.';
    if (status === 401 || status === 403) return 'Sesi Anda habis, silakan login kembali.';
    if (status === 400) return 'Format gambar tidak valid atau ukurannya terlalu besar.';
    if (status >= 500) return 'Gagal mengupload gambar ke server.';
  }

  // Generic fallbacks
  if (status === 401 || status === 403) return 'AUTH_ERROR'; // Digunakan oleh triggerAuth
  if (status >= 500) return 'Terjadi kesalahan pada server (HTTP 500).';
  if (status >= 400) return 'Permintaan tidak valid (HTTP 400).';
  if (status >= 200 && status < 300) return 'Sukses memproses permintaan.';
  
  return 'Terjadi kesalahan tidak dikenal.';
};

export const api = async <T = any>(endpoint: string, options: ApiOptions = {}): Promise<ApiResponse<T>> => {
  const { data, headers, ...customConfig } = options;
  const url = `${BASE_URL}/${endpoint}`;
  const method = (customConfig.method || 'GET').toUpperCase();
  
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

    return {
      success: false,
      error: responseData?.error || responseData?.message || message,
      message,
      status
    };
  } catch (err: any) {
    return {
      success: false,
      error: err.message,
      message: 'Koneksi sistem terputus atau jaringan bermasalah.',
      status: 500
    };
  }
};
