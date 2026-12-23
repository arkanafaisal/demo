// src/mockApi/handlers/auth.js
import { nowLocalISO } from '../helpers';
import { makeResponse } from '../response';
import { getUser, saveUser } from '../storage';

export function handleAuth(path, method, body) {
  if (path === 'auth/login' && method === 'POST') {
    const existing = getUser();
    const name = (body.identifier || existing?.username || 'user').split('@')[0].trim();
    const user = saveUser({
      id: existing?.id || 'usr-' + Date.now(),
      username: name,
      displayName: name,
      email: existing?.email || (body.identifier?.includes('@') ? body.identifier.trim() : null),
      publicKey: existing?.publicKey || '',
      emailVerified: existing?.emailVerified ?? true,
      createdAt: existing?.createdAt || nowLocalISO(),
    });
    return makeResponse({ accessToken: 'demo-access-token-' + Date.now(), user }, 200);
  }

  if (path === 'auth/register' && method === 'POST') {
    const username = (body.username || 'user').trim();
    const user = saveUser({
      id: 'usr-' + Date.now(),
      username,
      displayName: username,
      email: null,
      publicKey: '',
      emailVerified: true,
      createdAt: nowLocalISO(),
    });
    return makeResponse({ accessToken: 'demo-access-token-' + Date.now(), user }, 201);
  }

  if (path === 'auth/logout' && method === 'POST') {
    localStorage.removeItem('accessToken');
    return makeResponse({ message: 'Logged out' }, 200);
  }

  if (path === 'auth/refresh' && method === 'POST') {
    return makeResponse({ accessToken: 'demo-access-token-' + Date.now() }, 200);
  }

  if (path.startsWith('auth/verify-email/') && method === 'POST') {
    const user = getUser();
    if (user) saveUser({ ...user, emailVerified: true });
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
