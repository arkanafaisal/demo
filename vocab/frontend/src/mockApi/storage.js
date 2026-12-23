// src/mockApi/storage.js

export const KEYS = {
  USERS: 'vb_demo_users',
  SESSION: 'vb_demo_session_user_id',
  TOKENS: 'vb_demo_tokens',
};

export const TOKEN_TTL_MS = 15 * 60 * 1000; // 15 minutes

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

function generateHexToken(length = 64) {
  const bytes = new Uint8Array(length / 2);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

export function createOneTimeToken({ type, userId, email = null }) {
  const token = generateHexToken(64);
  const now = Date.now();
  const active = readJSON(KEYS.TOKENS, []).filter((t) => t.expiresAt > now);
  writeJSON(KEYS.TOKENS, [...active, { token, type, userId, email, expiresAt: now + TOKEN_TTL_MS }]);
  return token;
}

export function consumeOneTimeToken(token, expectedType) {
  const now = Date.now();
  const tokens = readJSON(KEYS.TOKENS, []);
  const match = tokens.find(
    (t) => t.token === token && t.type === expectedType && t.expiresAt > now
  );
  writeJSON(KEYS.TOKENS, tokens.filter((t) => t.token !== token && t.expiresAt > now));
  return match || null;
}

