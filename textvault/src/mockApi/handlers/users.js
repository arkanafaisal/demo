// src/mockApi/handlers/users.js
import { navigate } from '../../utils/navigation';
import { makeResponse } from '../response';
import {
  createOneTimeToken,
  deleteUserCascade,
  getCurrentUser,
  getUsers,
  sanitizeUser,
  saveUsers,
} from '../storage';

export function handleUsers(path, method, body) {
  if (path === 'users/me' && method === 'GET') {
    const user = getCurrentUser();
    if (!user) return makeResponse({ error: 'Unauthorized' }, 401);
    return makeResponse(sanitizeUser(user), 200);
  }

  const user = getCurrentUser();
  if (!user && path.startsWith('users/me')) {
    return makeResponse({ error: 'Unauthorized' }, 401);
  }

  if (path === 'users/me/username' && method === 'PATCH') {
    const nextName = (body.username || '').trim();
    const users = getUsers();
    const taken = users.some(
      (u) => u.id !== user.id && u.username.toLowerCase() === nextName.toLowerCase()
    );
    if (taken) return makeResponse({ error: 'Username is already taken.' }, 409);

    const updated = { ...user, username: nextName, displayName: nextName };
    saveUsers(users.map((u) => (u.id === user.id ? updated : u)));
    return makeResponse(sanitizeUser(updated), 200);
  }

  if (path === 'users/me/email' && method === 'PATCH') {
    const nextEmail = (body.email || '').trim();
    const users = getUsers();
    const taken = users.some(
      (u) => u.id !== user.id && u.email && u.email.toLowerCase() === nextEmail.toLowerCase()
    );
    if (taken) return makeResponse({ error: 'Email is already registered.' }, 409);

    const token = createOneTimeToken({
      type: 'verify_email',
      userId: user.id,
      email: nextEmail,
    });
    setTimeout(() => navigate(`/auth/verify-email/${token}`), 400);
    return makeResponse({ message: 'Verification link sent.', token }, 200);
  }

  if (path === 'users/me/password' && method === 'PATCH') {
    if (body.oldPassword && body.oldPassword !== user.password) {
      return makeResponse({ error: 'Incorrect current password.' }, 401);
    }
    const updated = { ...user, password: body.newPassword || user.password };
    saveUsers(getUsers().map((u) => (u.id === user.id ? updated : u)));
    return makeResponse({ message: 'Password updated' }, 200);
  }

  if (path === 'users/me/public-key' && method === 'PATCH') {
    const updated = { ...user, publicKey: (body.publicKey || '').trim() };
    saveUsers(getUsers().map((u) => (u.id === user.id ? updated : u)));
    return makeResponse(sanitizeUser(updated), 200);
  }

  if (path === 'users/me' && method === 'DELETE') {
    if (body.username && body.username !== user.username) {
      return makeResponse({ error: 'Invalid username confirmation.' }, 400);
    }
    deleteUserCascade(user.id);
    return makeResponse({ message: 'Account deleted' }, 200);
  }

  return null;
}
