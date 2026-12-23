// src/mockApi/handlers/admin.js
import { makeRes } from '../helpers';
import { KEYS, getList, sanitizeUser, saveList } from '../storage';

export function handleAdmin(path, method, body, params) {
  if (path === '/admin/dashboard' && method === 'GET') {
    const users = getList(KEYS.USERS);
    const patungan = getList(KEYS.PATUNGAN);
    const communities = getList(KEYS.COMMUNITY);
    const reviews = getList(KEYS.REVIEWS);

    return makeRes(
      {
        stats: {
          totalUsers: users.length,
          activeUsers: users.filter((u) => u.status !== 'banned').length,
          totalPatungan: patungan.length,
          activePatungan: patungan.filter((p) => p.status === 'open').length,
          totalCommunities: communities.length,
          totalReviews: reviews.length,
        },
        recentUsers: users.slice(0, 5).map(sanitizeUser),
        recentPatungan: patungan.slice(0, 5),
        recentReviews: reviews.slice(0, 5),
      },
      200
    );
  }

  if (path === '/users' && method === 'GET') {
    let users = getList(KEYS.USERS).map(sanitizeUser);
    const q = (params.get('q') || '').trim().toLowerCase();
    const status = params.get('status') || '';
    if (q) {
      users = users.filter(
        (u) =>
          (u.name || '').toLowerCase().includes(q) ||
          (u.email || '').toLowerCase().includes(q)
      );
    }
    if (status) {
      users = users.filter((u) => u.status === status);
    }
    return makeRes(users, 200);
  }

  const userDeleteMatch = path.match(/^\/users\/([^/]+)$/);
  if (userDeleteMatch && method === 'DELETE') {
    const id = decodeURIComponent(userDeleteMatch[1]);
    const action = params.get('action');
    const users = getList(KEYS.USERS);
    const idx = users.findIndex((u) => u.id === id);
    if (idx === -1) return makeRes(null, 404, 'Pengguna tidak ditemukan.');

    if (action === 'restore') {
      users[idx] = { ...users[idx], status: 'active' };
      saveList(KEYS.USERS, users);
      return makeRes(sanitizeUser(users[idx]), 200, 'Pengguna dipulihkan.');
    }

    if (body?.name && body.name !== users[idx].name) {
      return makeRes(null, 400, 'Konfirmasi nama tidak cocok.');
    }

    users[idx] = { ...users[idx], status: 'banned' };
    saveList(KEYS.USERS, users);
    return makeRes(sanitizeUser(users[idx]), 200, 'Pengguna dinonaktifkan.');
  }

  return null;
}

