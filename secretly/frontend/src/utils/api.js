// ==========================================
// src/utils/api.js
// ==========================================
import { toast } from 'sonner';
import { mockFetch } from '../mockApi';

const BASE_URL = import.meta.env.DEV 
  ? 'https://nodejs.arkana.studio/api' 
  : '/api';

// Fungsi helper navigasi (tanpa reload)
export const navigate = (path) => {
  window.history.pushState({}, '', path);
  const navEvent = new PopStateEvent('popstate');
  window.dispatchEvent(navEvent);
};

// Helper parser untuk mendukung res.sendStatus (teks HTTP status) dan JSON objek message
const parseApiResponse = async (response) => {
  try {
    const text = await response.text();
    if (!text) return { success: response.ok };
    try {
      const json = JSON.parse(text);
      if (json && typeof json === 'object') {
        if (typeof json.success !== 'boolean') json.success = response.ok;
        return json;
      }
    } catch (e) {
      // Jika res.sendStatus mengirim string status seperti "OK", "Created", "Forbidden", dll
      return { success: response.ok, statusText: text };
    }
    return { success: response.ok };
  } catch (err) {
    return { success: response.ok };
  }
};

// ==========================================
// 1. FETCH TANPA AUTH (Untuk Login/Register & Lupa Sandi)
// ==========================================
const fetchWithoutAuth = async (endpoint, options = {}) => {
  return mockFetch(endpoint, options);
};

// ==========================================
// 2. FETCH DENGAN AUTH (Ada logika 401 & 403)
// ==========================================
const fetchWithAuth = async (endpoint, options = {}) => {
  const { response, result } = await mockFetch(endpoint, options);
  if (response.status === 403) {
    localStorage.removeItem('accessToken');
    navigate('/');
  }
  return { response, result };
};

// ==========================================
// 3. OBJEK API
// ==========================================
const api = {
  auth: {
    login: (data) => fetchWithoutAuth('/auth/login', { method: 'POST', body: JSON.stringify(data) }),
    register: (data) => fetchWithoutAuth('/auth/register', { method: 'POST', body: JSON.stringify(data) }),
    logout: () => fetchWithAuth('/auth/logout', { method: 'POST' }),
    verifyEmail: (token) => fetchWithoutAuth(`/auth/verify-email/${token}`, { method: 'POST' }),
    resetPassword: (token, data) => fetchWithoutAuth(`/auth/reset-password/${token}`, { method: 'POST', body: JSON.stringify(data) }),
  },
  users: {
    getMe: () => fetchWithAuth('/users/me', { method: 'GET' }),
    toggleAllowMessages: (data) => fetchWithAuth('/users/me/allow-messages', { method: 'PUT', body: JSON.stringify(data) }),
    updateAvatar: (data) => fetchWithAuth('/users/me/avatar', { method: 'PUT', body: JSON.stringify(data) }),
    updateUsername: (data) => fetchWithAuth('/users/me/username', { method: 'PUT', body: JSON.stringify(data) }),
    updateBio: (data) => fetchWithAuth('/users/me/bio', { method: 'PUT', body: JSON.stringify(data) }),
    updateEmail: (data) => fetchWithAuth('/users/me/email', { method: 'PUT', body: JSON.stringify(data) }),
    updatePassword: (data) => fetchWithAuth('/users/me/password', { method: 'PUT', body: JSON.stringify(data) }),
    refreshPublicId: () => fetchWithAuth('/users/me/public-id', { method: 'POST' }),
    // Pembaruan: forgotPassword sekarang disetel menjadi fetchWithoutAuth
    forgotPassword: (data) => fetchWithoutAuth('/users/forgot-password', { method: 'POST', body: JSON.stringify(data) }),

    getMessages: (queryString = '') => fetchWithAuth(`/messages/me${queryString}`, { method: 'GET' }),
    updateMessage: (id, data) => fetchWithAuth(`/messages/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
    deleteMessage: (id) => fetchWithAuth(`/messages/${id}`, { method: 'DELETE' })
  },
  public: {
    getProfile: (publicId) => fetchWithoutAuth(`/users/${publicId}`, { method: 'GET' }),
    sendMessage: (publicId, data) => fetchWithoutAuth(`/messages/send/${publicId}`, { method: 'POST', body: JSON.stringify(data) })
  }
};

export default api;