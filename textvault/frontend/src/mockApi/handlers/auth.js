// src/mockApi/handlers/auth.js
import { DEFAULT_USER } from '../data';
import { nowLocalISO } from '../helpers';
import { makeResponse } from '../response';
import { getUser, saveUser } from '../storage';

export function handleAuth(path, method, body) {
  if (path === 'auth/login' && method === 'POST') {
    const user = getUser();
    if (body.identifier) {
      const name = body.identifier.split('@')[0];
      saveUser({ ...user, username: name, displayName: name });
    }
    return makeResponse({ accessToken: 'demo-access-token-' + Date.now() }, 200);
  }

  if (path === 'auth/register' && method === 'POST') {
    const username = (body.username || 'demo-user').trim();
    const user = saveUser({
      ...DEFAULT_USER,
      id: 'usr-' + Date.now(),
      username,
      displayName: username,
      email: null,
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
    saveUser({ ...user, emailVerified: true });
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

