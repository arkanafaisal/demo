// src/mockApi/handlers/auth.js
import { generateId, generatePublicId } from '../helpers';
import { makeResult } from '../response';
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
    const username = (body.username || '').trim();
    const password = body.password || '';
    const users = getUsers();

    if (users.some((u) => u.username.toLowerCase() === username.toLowerCase())) {
      return makeResult({ message: 'Username is already taken.' }, 409);
    }

    const newUser = {
      id: generateId('usr'),
      publicId: generatePublicId(),
      username,
      bio: '',
      avatar: null,
      email: null,
      password,
      allowMessages: true,
      emailVerified: false,
      createdAt: new Date().toISOString(),
    };

    saveUsers([...users, newUser]);
    setSessionUserId(newUser.id);
    const accessToken = `demo-token-${newUser.id}`;
    localStorage.setItem('accessToken', accessToken);

    return makeResult(
      { data: { accessToken, user: sanitizeUser(newUser) }, accessToken, message: 'Registration successful.' },
      201
    );
  }

  if (path === '/auth/login' && method === 'POST') {
    const identifier = (body.identifier || body.username || body.email || '').trim().toLowerCase();
    const password = body.password || '';
    const user = getUsers().find(
      (u) =>
        u.username.toLowerCase() === identifier ||
        (u.email && u.email.toLowerCase() === identifier)
    );

    if (!user || user.password !== password) {
      return makeResult({ message: 'Incorrect username/email or password.' }, 401);
    }

    setSessionUserId(user.id);
    const accessToken = `demo-token-${user.id}`;
    localStorage.setItem('accessToken', accessToken);

    return makeResult(
      { data: { accessToken, user: sanitizeUser(user) }, accessToken, message: 'Login successful.' },
      200
    );
  }

  if (path === '/auth/logout' && method === 'POST') {
    clearSession();
    return makeResult({ message: 'Logged out.' }, 200);
  }

  if (path === '/auth/refresh' && method === 'POST') {
    const user = getCurrentUser();
    if (!user) return makeResult({ message: 'Unauthorized' }, 401);
    const accessToken = `demo-token-${user.id}`;
    return makeResult({ data: accessToken, accessToken }, 200);
  }

  return null;
}

