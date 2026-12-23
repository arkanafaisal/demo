// src/mockApi/handlers/users.js
import { getPublicQuizQuestions } from '../helpers';
import {
  consumeOneTimeToken,
  createOneTimeToken,
  getCurrentUser,
  getUsers,
  sanitizeUser,
  saveUsers,
} from '../storage';

export function handleUsers(path, method, body, params) {
  if (path === '/data/guest-quiz' && method === 'GET') {
    return { success: true, data: getPublicQuizQuestions() };
  }

  if (path === '/users/' && method === 'GET') {
    const leaderboard = [...getUsers()]
      .sort((a, b) => (b.score || 0) - (a.score || 0))
      .map(sanitizeUser);
    return { success: true, data: leaderboard };
  }

  if (path === '/users/me' && method === 'GET') {
    const user = getCurrentUser();
    if (!user) return { success: false, message: 'Session expired', forceLogout: true };
    return { success: true, data: sanitizeUser(user) };
  }

  if (path === '/users/update-username' && method === 'PATCH') {
    const user = getCurrentUser();
    if (!user) return { success: false, message: 'Unauthorized', forceLogout: true };
    if (body?.password && body.password !== user.password) {
      return { success: false, message: 'Password salah.' };
    }
    const newUsername = (body?.newUsername || '').trim();
    const users = getUsers();
    if (users.some((u) => u.id !== user.id && u.username.toLowerCase() === newUsername.toLowerCase())) {
      return { success: false, message: 'Username sudah digunakan.' };
    }
    const updated = { ...user, username: newUsername };
    saveUsers(users.map((u) => (u.id === user.id ? updated : u)));
    return { success: true, data: sanitizeUser(updated), message: 'Username berhasil diperbarui.' };
  }

  if (path === '/users/update-email' && method === 'PATCH') {
    const user = getCurrentUser();
    if (!user) return { success: false, message: 'Unauthorized', forceLogout: true };
    if (body?.password && body.password !== user.password) {
      return { success: false, message: 'Password salah.' };
    }
    const newEmail = (body?.newEmail || '').trim().toLowerCase();
    const users = getUsers();
    if (users.some((u) => u.id !== user.id && u.email && u.email.toLowerCase() === newEmail)) {
      return { success: false, message: 'Email sudah terdaftar.' };
    }
    const token = createOneTimeToken({ type: 'verify_email', userId: user.id, email: newEmail });
    setTimeout(() => {
      window.location.hash = `#/verify-email?token=${token}`;
    }, 350);
    return { success: true, message: 'Link verifikasi dikirim.', token };
  }

  if (path === '/users/reset-password' && method === 'PATCH') {
    const user = getCurrentUser();
    if (!user) return { success: false, message: 'Unauthorized', forceLogout: true };
    const token = createOneTimeToken({ type: 'reset_password', userId: user.id, email: user.email });
    setTimeout(() => {
      window.location.hash = `#/reset-password?token=${token}`;
    }, 350);
    return { success: true, message: 'Link reset password dikirim.', token };
  }

  if (path === '/users/verify-email' && method === 'GET') {
    const token = params?.get('token') || '';
    const tokenData = consumeOneTimeToken(token, 'verify_email');
    if (!tokenData) {
      return { success: false, message: 'Token verifikasi tidak valid atau sudah kedaluwarsa.' };
    }
    saveUsers(
      getUsers().map((u) =>
        u.id === tokenData.userId ? { ...u, email: tokenData.email || u.email, emailVerified: true } : u
      )
    );
    return { success: true, message: 'Email berhasil diverifikasi.' };
  }

  if (path === '/users/verify-reset-password' && method === 'PATCH') {
    const token = params?.get('token') || '';
    const tokenData = consumeOneTimeToken(token, 'reset_password');
    if (!tokenData) {
      return { success: false, message: 'Token reset password tidak valid atau sudah kedaluwarsa.' };
    }
    saveUsers(
      getUsers().map((u) =>
        u.id === tokenData.userId ? { ...u, password: body?.password || u.password } : u
      )
    );
    return { success: true, message: 'Password berhasil direset.' };
  }

  return null;
}

