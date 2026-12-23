// src/mockApi/handlers/history.js
import { makeRes } from '../helpers';
import { KEYS, getCurrentUser, getList } from '../storage';

export function handleHistory(path, method) {
  if (path === '/public/stats' && method === 'GET') {
    return makeRes(
      {
        totalUsers: getList(KEYS.USERS).length,
        totalPatungan: getList(KEYS.PATUNGAN).length,
        totalCommunities: getList(KEYS.COMMUNITY).length,
      },
      200
    );
  }

  if (path === '/history' && method === 'GET') {
    const user = getCurrentUser();
    if (!user) return makeRes(null, 401);
    const items = getList(KEYS.PATUNGAN).filter(
      (p) => p.hostId === user.id && (p.status === 'finished' || p.status === 'completed')
    );
    return makeRes(items, 200);
  }

  if (path === '/history/summary' && method === 'GET') {
    const user = getCurrentUser();
    if (!user) return makeRes(null, 401);
    const items = getList(KEYS.PATUNGAN).filter((p) => p.hostId === user.id);
    const totalSaved = items.reduce((sum, p) => sum + (Number(p.totalPrice) || 0), 0);
    return makeRes({ totalTransactions: items.length, totalSaved }, 200);
  }

  return null;
}

