// src/mockApi/storage.js

export const KEYS = {
  USERS: 'tb_demo_users',
  SESSION: 'tb_demo_session_user_id',
  PATUNGAN: 'tb_demo_patungan',
  PARTICIPANTS: 'tb_demo_participants',
  COMMENTS: 'tb_demo_comments',
  REVIEWS: 'tb_demo_reviews',
  COMMUNITY: 'tb_demo_community',
  COMMUNITY_COMMENTS: 'tb_demo_community_comments',
};

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

export const getList = (key) => {
  const data = readJSON(key, []);
  return Array.isArray(data) ? data : [];
};

export const saveList = (key, data) => {
  writeJSON(key, data);
  return data;
};

export const getSessionUserId = () => localStorage.getItem(KEYS.SESSION);
export const setSessionUserId = (id) =>
  id ? localStorage.setItem(KEYS.SESSION, id) : localStorage.removeItem(KEYS.SESSION);

export const getCurrentUser = () => {
  const id = getSessionUserId();
  if (!id) return null;
  return getList(KEYS.USERS).find((u) => u.id === id && u.status !== 'banned') || null;
};

export const sanitizeUser = (user) => {
  if (!user) return null;
  const { password: _password, ...safe } = user;
  return safe;
};

export const clearSession = () => localStorage.removeItem(KEYS.SESSION);

