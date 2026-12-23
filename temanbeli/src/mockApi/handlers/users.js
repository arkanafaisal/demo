// src/mockApi/handlers/users.js
import { makeRes } from '../helpers';
import { KEYS, getCurrentUser, getList, sanitizeUser, saveList } from '../storage';

export function handleUsers(path, method, body) {
  if (!path.startsWith('/users/')) return null;

  const user = getCurrentUser();
  if (!user) return makeRes(null, 401, 'Silakan login terlebih dahulu.');

  if (path === '/users/profile' && method === 'GET') {
    return makeRes(sanitizeUser(user), 200);
  }

  if (path === '/users/profile' && method === 'PUT') {
    const updated = {
      ...user,
      department: body?.department ?? user.department,
      password: body?.password ? body.password : user.password,
    };
    saveList(
      KEYS.USERS,
      getList(KEYS.USERS).map((u) => (u.id === user.id ? updated : u))
    );
    return makeRes(sanitizeUser(updated), 200, 'Profil diperbarui.');
  }

  if (path === '/users/reviews' && method === 'GET') {
    return makeRes(
      getList(KEYS.REVIEWS).filter((r) => r.userId === user.id),
      200
    );
  }

  if (path === '/users/activity' && method === 'GET') {
    const hosted = getList(KEYS.PATUNGAN).filter((p) => p.hostId === user.id);
    const joinedIds = new Set(
      getList(KEYS.PARTICIPANTS)
        .filter((pt) => pt.userId === user.id)
        .map((pt) => pt.patunganId)
    );
    const joined = getList(KEYS.PATUNGAN).filter((p) => joinedIds.has(p.id));
    return makeRes({ hosted, joined }, 200);
  }

  if (path === '/users/communities' && method === 'GET') {
    return makeRes(
      getList(KEYS.COMMUNITY).filter((c) => c.authorId === user.id),
      200
    );
  }

  return null;
}

