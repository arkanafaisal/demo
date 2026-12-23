// src/mockApi/storage.js

export const KEYS = {
  USERS: 'vb_demo_users',
  SESSION: 'vb_demo_session_user_id',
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
    // Ignore storage quota errors in demo mode
  }
}

export const getUsers = () => {
  const data = readJSON(KEYS.USERS, []);
  return Array.isArray(data) ? data : [];
};

export const saveUsers = (users) => {
  writeJSON(KEYS.USERS, users);
  return users;
};

export const getSessionUserId = () => localStorage.getItem(KEYS.SESSION);
export const setSessionUserId = (id) =>
  id ? localStorage.setItem(KEYS.SESSION, id) : localStorage.removeItem(KEYS.SESSION);

export const getCurrentUser = () => {
  const id = getSessionUserId();
  if (!id) return null;
  return getUsers().find((u) => u.id === id) || null;
};

export const sanitizeUser = (user) => {
  if (!user) return null;
  const { password: _password, ...safe } = user;
  return safe;
};

export const clearSession = () => localStorage.removeItem(KEYS.SESSION);
