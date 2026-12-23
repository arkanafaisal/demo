// src/mockApi/handlers/auth.js
import { navigate } from '../../utils/navigation';
import { nowLocalISO } from '../helpers';
import { makeResponse } from '../response';
import {
  clearSession,
  consumeOneTimeToken,
  createOneTimeToken,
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
    const token = path.split('auth/verify-email/')[1];
    const tokenData = consumeOneTimeToken(token, 'verify_email');
    if (!tokenData) {
      return makeResponse({ error: 'Verification link is invalid or has expired.' }, 400);
    }

    const users = getUsers().map((u) =>
      u.id === tokenData.userId
        ? { ...u, email: tokenData.email || u.email, emailVerified: true }
        : u
    );
    saveUsers(users);
    return makeResponse({ message: 'Email verified' }, 200);
  }

  if (path.startsWith('auth/reset-password/') && method === 'POST') {
    const token = path.split('auth/reset-password/')[1];
    const tokenData = consumeOneTimeToken(token, 'reset_password');
    if (!tokenData) {
      return makeResponse({ error: 'The reset link is invalid or has expired.' }, 401);
    }

    const users = getUsers().map((u) =>
      u.id === tokenData.userId ? { ...u, password: body.password || u.password } : u
    );
    saveUsers(users);
    return makeResponse({ message: 'Password reset' }, 200);
  }

  if (path === 'auth/forgot-password' && method === 'POST') {
    const email = (body.email || '').trim().toLowerCase();
    const targetUser = getUsers().find((u) => u.email && u.email.toLowerCase() === email);
    if (!targetUser) {
      return makeResponse({ error: 'Email address not found.' }, 404);
    }

    const token = createOneTimeToken({
      type: 'reset_password',
      userId: targetUser.id,
      email: targetUser.email,
    });
    setTimeout(() => navigate(`/auth/reset-password/${token}`), 400);
    return makeResponse({ message: 'Password reset link sent.', token }, 200);
  }

  return null;
}
