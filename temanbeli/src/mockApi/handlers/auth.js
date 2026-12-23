// src/mockApi/handlers/auth.js
import { generateId, makeRes } from '../helpers';
import {
  KEYS,
  clearSession,
  getCurrentUser,
  getList,
  sanitizeUser,
  saveList,
  setSessionUserId,
} from '../storage';

export function handleAuth(path, method, body) {
  if ((path === '/auth/login' || path === '/auth/login-manual') && method === 'POST') {
    const users = getList(KEYS.USERS);
    const email = (body?.email || (body?.credential ? 'user@temanbeli.demo' : '')).trim().toLowerCase();
    const password = body?.password || '';

    let user = users.find((u) => u.email.toLowerCase() === email);

    if (path === '/auth/login-manual') {
      if (!email) return makeRes(null, 400, 'Email wajib diisi.');
      if (user) {
        if (user.password !== password) return makeRes(null, 401, 'Email atau password salah.');
        if (user.status === 'banned') return makeRes(null, 403, 'Akun Anda dinonaktifkan.');
      } else {
        // Multi-user demo: auto-create account on first manual login
        user = {
          id: generateId('usr'),
          name: email.split('@')[0],
          email,
          password,
          department: 'Umum',
          role: 'user',
          status: 'active',
          createdAt: new Date().toISOString(),
        };
        saveList(KEYS.USERS, [...users, user]);
      }
    } else if (!user) {
      user = {
        id: generateId('usr'),
        name: email.split('@')[0] || 'Pengguna Demo',
        email,
        password: '',
        department: 'Umum',
        role: 'user',
        status: 'active',
        createdAt: new Date().toISOString(),
      };
      saveList(KEYS.USERS, [...users, user]);
    }

    setSessionUserId(user.id);
    return makeRes(sanitizeUser(user), 200, 'Login berhasil.');
  }

  if (path === '/auth/logout' && method === 'POST') {
    clearSession();
    return makeRes(null, 200, 'Logout berhasil.');
  }

  if (path === '/auth/refresh' && method === 'POST') {
    const user = getCurrentUser();
    return user ? makeRes(sanitizeUser(user), 200) : makeRes(null, 401);
  }

  return null;
}

