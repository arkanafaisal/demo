// src/mockApi/storage.js

export const STORAGE_KEY_USERS = 'sc_demo_users';
export const STORAGE_KEY_MESSAGES = 'sc_demo_messages';
export const STORAGE_KEY_SESSION = 'sc_demo_session_user_id';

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

export function getMessages() {
  const existing = readJSON(STORAGE_KEY_MESSAGES, []);
  return Array.isArray(existing) ? existing : [];
}

export function saveMessages(messages) {
  writeJSON(STORAGE_KEY_MESSAGES, messages);
  return messages;
}

export function clearSession() {
  localStorage.removeItem(STORAGE_KEY_SESSION);
  localStorage.removeItem('accessToken');
}

export function deleteUserCascade(userId) {
  saveUsers(getUsers().filter((u) => u.id !== userId));
  saveMessages(getMessages().filter((m) => m.userId !== userId));
  clearSession();
}

