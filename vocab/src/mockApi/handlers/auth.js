// src/mockApi/handlers/auth.js
import { generateId } from '../helpers';
import {
  clearSession,
  getCurrentUser,
  getUsers,
  sanitizeUser,
  saveUsers,
  setSessionUserId,
} from '../storage';

export function handleAuth(path, method, body) {
  if (path === '/auth/register' && method === 'POST') {
    const username = (body?.username || '').trim();
    const password = body?.password || '';
    const email = body?.email ? body.email.trim().toLowerCase() : null;
    const users = getUsers();

    if (users.some((u) => u.username.toLowerCase() === username.toLowerCase())) {
      return { success: false, message: 'Username sudah digunakan.' };
    }
    if (email && users.some((u) => u.email && u.email.toLowerCase() === email)) {
      return { success: false, message: 'Email sudah terdaftar.' };
    }

    const newUser = {
      id: generateId('usr'),
      username,
      email,
      password,
      score: 0,
      streak: 0,
      emailVerified: false,
      createdAt: new Date().toISOString(),
    };

    saveUsers([...users, newUser]);
    setSessionUserId(newUser.id);
    return { success: true, data: sanitizeUser(newUser), message: 'Registrasi berhasil.' };
  }

  if (path === '/auth/login' && method === 'POST') {
    const identifier = (body?.email || body?.username || '').trim().toLowerCase();
    const password = body?.password || '';
    const user = getUsers().find(
      (u) =>
        u.username.toLowerCase() === identifier ||
        (u.email && u.email.toLowerCase() === identifier)
    );

    if (!user || user.password !== password) {
      return { success: false, message: 'Username/email atau password salah.' };
    }

    setSessionUserId(user.id);
    return { success: true, data: sanitizeUser(user), message: 'Login berhasil.' };
  }

  if (path === '/auth/logout' && method === 'DELETE') {
    clearSession();
    return { success: true, message: 'Logout berhasil.' };
  }

  if (path === '/auth/refresh' && method === 'POST') {
    const user = getCurrentUser();
    return user
      ? { success: true, data: sanitizeUser(user) }
      : { success: false, message: 'Session expired', forceLogout: true };
  }

  return null;
}

