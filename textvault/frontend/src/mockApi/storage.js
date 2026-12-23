// src/mockApi/storage.js

export const STORAGE_KEY_USER = 'tv_demo_user';
export const STORAGE_KEY_RECORDS = 'tv_demo_records';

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

export function getUser() {
  return readJSON(STORAGE_KEY_USER, null);
}

export function saveUser(user) {
  writeJSON(STORAGE_KEY_USER, user);
  return user;
}

export function getRecords() {
  const existing = readJSON(STORAGE_KEY_RECORDS, []);
  return Array.isArray(existing) ? existing : [];
}

export function saveRecords(records) {
  writeJSON(STORAGE_KEY_RECORDS, records);
  return records;
}

export function clearDemoSession() {
  localStorage.removeItem(STORAGE_KEY_USER);
  localStorage.removeItem(STORAGE_KEY_RECORDS);
  localStorage.removeItem('accessToken');
}
