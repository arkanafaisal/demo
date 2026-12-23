// src/mockApi/handlers/auth.js
import { nowLocalISO } from '../helpers';
import { makeResponse } from '../response';
import {
  clearSession,
  getCurrentUser,
  getUsers,
  sanitizeUser,
  saveUsers,
  setSessionUserId,
} from '../storage';

export function handleAuth(path, method, body) {
  if (path === 'auth/register' && method === 'POST') {
    const username = (body.username || '').trim();
    const password = body.password || '';
    const users = getUsers();

    const exists = users.some((u) => u.username.toLowerCase() === username.toLowerCase());
    if (exists) {
      return makeResponse({ error: 'Username is already taken.' }, 409);
    }

    const newUser = {
      id: 'usr-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      username,
      displayName: username,
      email: null,
      password,
      publicKey: '',
      emailVerified: true,
      createdAt: nowLocalISO(),
    };

    saveUsers([...users, newUser]);
    setSessionUserId(newUser.id);

    return makeResponse(
      { accessToken: 'demo-access-token-' + newUser.id, user: sanitizeUser(newUser) },
      201
    );
  }

  if (path === 'auth/login' && method === 'POST') {
    const identifier = (body.identifier || '').trim().toLowerCase();
    const password = body.password || '';
    const users = getUsers();

    const user = users.find(
      (u) =>
        u.username.toLowerCase() === identifier ||
        (u.email && u.email.toLowerCase() === identifier)
    );

    if (!user || user.password !== password) {
      return makeResponse({ error: 'Incorrect username/email or password.' }, 401);
    }

    setSessionUserId(user.id);
    return makeResponse(
      { accessToken: 'demo-access-token-' + user.id, user: sanitizeUser(user) },
      200
    );
  }

  if (path === 'auth/logout' && method === 'POST') {
    clearSession();
    return makeResponse({ message: 'Logged out' }, 200);
  }

  if (path === 'auth/refresh' && method === 'POST') {
    const user = getCurrentUser();
    if (!user) return makeResponse({ error: 'Unauthorized' }, 401);
    return makeResponse({ accessToken: 'demo-access-token-' + user.id }, 200);
  }

  if (path.startsWith('auth/verify-email/') && method === 'POST') {
    const user = getCurrentUser();
    if (user) {
      const users = getUsers().map((u) =>
        u.id === user.id ? { ...u, emailVerified: true } : u
      );
      saveUsers(users);
    }
    return makeResponse({ message: 'Email verified' }, 200);
  }

  if (path.startsWith('auth/reset-password/') && method === 'POST') {
    return makeResponse({ message: 'Password reset' }, 200);
  }

  if (path === 'auth/forgot-password' && method === 'POST') {
    return makeResponse({ message: 'Reset link sent' }, 200);
  }

  return null;
}
