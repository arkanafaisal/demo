// src/mockApi/storage.js

export const STORAGE_KEY_USERS = 'tv_demo_users';
export const STORAGE_KEY_RECORDS = 'tv_demo_records';
export const STORAGE_KEY_SESSION = 'tv_demo_session_user_id';
export const STORAGE_KEY_TOKENS = 'tv_demo_tokens';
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

export function getUsers() {
  const existing = readJSON(STORAGE_KEY_USERS, []);
  return Array.isArray(existing) ? existing : [];
}

export function saveUsers(users) {
  writeJSON(STORAGE_KEY_USERS, users);
  return users;
}

export function getSessionUserId() {
  return localStorage.getItem(STORAGE_KEY_SESSION);
}

export function setSessionUserId(userId) {
  if (userId) {
    localStorage.setItem(STORAGE_KEY_SESSION, userId);
  } else {
    localStorage.removeItem(STORAGE_KEY_SESSION);
  }
}

export function getCurrentUser() {
  const token = localStorage.getItem('accessToken');
  const sessionId = getSessionUserId();
  if (!token || !sessionId) return null;
  return getUsers().find((u) => u.id === sessionId) || null;
}

export function sanitizeUser(user) {
  if (!user) return null;
  const { password: _password, ...safe } = user;
  return safe;
}

export function getRecords() {
  const existing = readJSON(STORAGE_KEY_RECORDS, []);
  return Array.isArray(existing) ? existing : [];
}

export function saveRecords(records) {
  writeJSON(STORAGE_KEY_RECORDS, records);
  return records;
}

export function clearSession() {
  localStorage.removeItem(STORAGE_KEY_SESSION);
  localStorage.removeItem('accessToken');
}

export function deleteUserCascade(userId) {
  saveUsers(getUsers().filter((u) => u.id !== userId));
  saveRecords(getRecords().filter((r) => r.userId !== userId));
  saveTokens(getTokens().filter((t) => t.userId !== userId));
  clearSession();
}

function getTokens() {
  const existing = readJSON(STORAGE_KEY_TOKENS, []);
  return Array.isArray(existing) ? existing : [];
}

function saveTokens(tokens) {
  writeJSON(STORAGE_KEY_TOKENS, tokens);
  return tokens;
}

function generateHexToken(length = 64) {
  const bytes = new Uint8Array(length / 2);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

export function createOneTimeToken({ type, userId, email = null }) {
  const token = generateHexToken(64);
  const now = Date.now();
  const active = getTokens().filter((t) => t.expiresAt > now);
  saveTokens([
    ...active,
    { token, type, userId, email, expiresAt: now + TOKEN_TTL_MS },
  ]);
  return token;
}

export function consumeOneTimeToken(token, expectedType) {
  const now = Date.now();
  const tokens = getTokens();
  const match = tokens.find(
    (t) => t.token === token && t.type === expectedType && t.expiresAt > now
  );
  // Remove matched token (one-time use) and purge expired tokens
  saveTokens(tokens.filter((t) => t.token !== token && t.expiresAt > now));
  return match || null;
}
