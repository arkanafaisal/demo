// src/mockApi/handlers/users.js
import { getPublicQuizQuestions } from '../helpers';
import { getCurrentUser, getUsers, sanitizeUser, saveUsers } from '../storage';

export function handleUsers(path, method, body) {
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

  return null;
}
