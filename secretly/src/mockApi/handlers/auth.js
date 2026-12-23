// src/mockApi/handlers/auth.js
import { navigate } from '../../utils/api';
import { generateId, generatePublicId } from '../helpers';
import { makeResult } from '../response';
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

  if (path.startsWith('/auth/verify-email/') && method === 'POST') {
    const token = path.split('/auth/verify-email/')[1];
    const tokenData = consumeOneTimeToken(token, 'verify_email');
    if (!tokenData) {
      return makeResult({ message: 'Verification link is invalid or has expired.' }, 400);
    }
    saveUsers(
      getUsers().map((u) =>
        u.id === tokenData.userId
          ? { ...u, email: tokenData.email || u.email, emailVerified: true }
          : u
      )
    );
    return makeResult({ message: 'Email verified successfully.' }, 200);
  }

  if (path.startsWith('/auth/reset-password/') && method === 'POST') {
    const token = path.split('/auth/reset-password/')[1];
    const tokenData = consumeOneTimeToken(token, 'reset_password');
    if (!tokenData) {
      return makeResult({ message: 'The reset link is invalid or has expired.' }, 401);
    }
    saveUsers(
      getUsers().map((u) =>
        u.id === tokenData.userId ? { ...u, password: body.password || u.password } : u
      )
    );
    return makeResult({ message: 'Password has been reset successfully.' }, 200);
  }

  if (path === '/users/forgot-password' && method === 'POST') {
    const email = (body.email || '').trim().toLowerCase();
    const targetUser = getUsers().find((u) => u.email && u.email.toLowerCase() === email);
    if (!targetUser) {
      return makeResult({ message: 'Email address not found.' }, 404);
    }
    const token = createOneTimeToken({
      type: 'reset_password',
      userId: targetUser.id,
      email: targetUser.email,
    });
    setTimeout(() => navigate(`/reset-password/${token}`), 400);
    return makeResult({ message: 'Password reset link sent.', token }, 200);
  }

  return null;
}

