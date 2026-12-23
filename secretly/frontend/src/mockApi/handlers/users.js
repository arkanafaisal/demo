// src/mockApi/handlers/users.js
import { navigate } from '../../utils/api';
import { generatePublicId } from '../helpers';
import { makeResult } from '../response';
import {
  createOneTimeToken,
  getCurrentUser,
  getUsers,
  sanitizeUser,
  saveUsers,
} from '../storage';

export function handleUsers(path, method, body) {
  if (!path.startsWith('/users/me')) return null;

  const user = getCurrentUser();
  if (!user) return makeResult({ message: 'Unauthorized' }, 401);

  if (path === '/users/me' && method === 'GET') {
    return makeResult({ data: sanitizeUser(user) }, 200);
  }

  if (path === '/users/me/allow-messages' && method === 'PUT') {
    const allowMessages = typeof body.allowMessages === 'boolean' ? body.allowMessages : !user.allowMessages;
    const updated = { ...user, allowMessages };
    saveUsers(getUsers().map((u) => (u.id === user.id ? updated : u)));
    return makeResult({ data: sanitizeUser(updated), message: 'Settings updated.' }, 200);
  }

  if (path === '/users/me/avatar' && method === 'PUT') {
    const updated = { ...user, avatar: body.avatar ?? user.avatar };
    saveUsers(getUsers().map((u) => (u.id === user.id ? updated : u)));
    return makeResult({ data: sanitizeUser(updated), message: 'Avatar updated.' }, 200);
  }

  if (path === '/users/me/username' && method === 'PUT') {
    const nextName = (body.username || '').trim();
    const users = getUsers();
    if (users.some((u) => u.id !== user.id && u.username.toLowerCase() === nextName.toLowerCase())) {
      return makeResult({ message: 'Username is already taken.' }, 409);
    }
    const updated = { ...user, username: nextName };
    saveUsers(users.map((u) => (u.id === user.id ? updated : u)));
    return makeResult({ data: sanitizeUser(updated), message: 'Username updated.' }, 200);
  }

  if (path === '/users/me/bio' && method === 'PUT') {
    const updated = { ...user, bio: body.bio ?? '' };
    saveUsers(getUsers().map((u) => (u.id === user.id ? updated : u)));
    return makeResult({ data: sanitizeUser(updated), message: 'Bio updated.' }, 200);
  }

  if (path === '/users/me/email' && method === 'PUT') {
    const nextEmail = (body.email || '').trim();
    const users = getUsers();
    if (users.some((u) => u.id !== user.id && u.email && u.email.toLowerCase() === nextEmail.toLowerCase())) {
      return makeResult({ message: 'Email is already registered.' }, 409);
    }
    const token = createOneTimeToken({
      type: 'verify_email',
      userId: user.id,
      email: nextEmail,
    });
    setTimeout(() => navigate(`/verify-email/${token}`), 400);
    return makeResult({ message: 'Verification link sent.', token }, 200);
  }

  if (path === '/users/me/password' && method === 'PUT') {
    const oldPassword = body.oldPassword || body.currentPassword;
    if (oldPassword && oldPassword !== user.password) {
      return makeResult({ message: 'Incorrect current password.' }, 401);
    }
    const updated = { ...user, password: body.newPassword || body.password || user.password };
    saveUsers(getUsers().map((u) => (u.id === user.id ? updated : u)));
    return makeResult({ message: 'Password updated.' }, 200);
  }

  if (path === '/users/me/public-id' && method === 'POST') {
    const updated = { ...user, publicId: generatePublicId() };
    saveUsers(getUsers().map((u) => (u.id === user.id ? updated : u)));
    return makeResult({ data: sanitizeUser(updated), publicId: updated.publicId, message: 'Public ID refreshed.' }, 200);
  }

  return null;
}

