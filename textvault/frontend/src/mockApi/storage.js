// src/mockApi/storage.js
import { DEFAULT_USER, DEFAULT_RECORDS } from './data';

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
  const existing = readJSON(STORAGE_KEY_USER, null);
  if (existing) return existing;
  writeJSON(STORAGE_KEY_USER, DEFAULT_USER);
  return { ...DEFAULT_USER };
}

export function saveUser(user) {
  writeJSON(STORAGE_KEY_USER, user);
  return user;
}

export function getRecords() {
  const existing = readJSON(STORAGE_KEY_RECORDS, null);
  if (Array.isArray(existing)) return existing;
  writeJSON(STORAGE_KEY_RECORDS, DEFAULT_RECORDS);
  return [...DEFAULT_RECORDS];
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

