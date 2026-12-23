// src/mockApi/helpers.js

export function generateId(prefix = 'id') {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function makeRes(payload = null, code = 200, message = null, r = null) {
  return {
    success: code >= 200 && code < 300,
    code,
    payload,
    message,
    r,
  };
}

