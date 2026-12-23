// src/mockApi/handlers/users.js
import { makeResponse } from '../response';
import { getUser, saveUser, clearDemoSession } from '../storage';

export function handleUsers(path, method, body) {
  if (path === 'users/me' && method === 'GET') {
    const user = getUser();
    if (!localStorage.getItem('accessToken') || !user) {
      return makeResponse({ error: 'Unauthorized' }, 401);
    }
    return makeResponse(user, 200);
  }

  if (path === 'users/me/username' && method === 'PATCH') {
    const user = getUser();
    const nextName = (body.username || user.username).trim();
    return makeResponse(saveUser({ ...user, username: nextName, displayName: nextName }), 200);
  }

  if (path === 'users/me/email' && method === 'PATCH') {
    const user = getUser();
    return makeResponse(saveUser({ ...user, email: body.email || user.email }), 200);
  }

  if (path === 'users/me/password' && method === 'PATCH') {
    return makeResponse({ message: 'Password updated' }, 200);
  }

  if (path === 'users/me/public-key' && method === 'PATCH') {
    const user = getUser();
    return makeResponse(saveUser({ ...user, publicKey: (body.publicKey || '').trim() }), 200);
  }

  if (path === 'users/me' && method === 'DELETE') {
    clearDemoSession();
    return makeResponse({ message: 'Account deleted' }, 200);
  }

  return null;
}

