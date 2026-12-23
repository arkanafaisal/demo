// src/mockApi/index.js
// Fake fetcher router for frontend-only demo mode.
// All endpoints always succeed (HTTP 200/201) with localStorage persistence.
import { parseBody } from './helpers';
import { makeResponse } from './response';
import { handleAuth } from './handlers/auth';
import { handleUsers } from './handlers/users';
import { handleRecords } from './handlers/records';
import { handlePublic } from './handlers/public';
import { handleFeedback } from './handlers/feedback';

const handlers = [handleAuth, handleUsers, handleRecords, handlePublic, handleFeedback];

export async function mockFetch(endpoint, options = {}) {
  // Small delay so loading states and spinners remain visible in the demo
  await new Promise((resolve) => setTimeout(resolve, 180));

  const method = (options.method || 'GET').toUpperCase();
  const body = parseBody(options.body);
  const [pathPart, queryPart = ''] = endpoint.split('?');
  const path = pathPart.replace(/^\/+|\/+$/g, '');
  const params = new URLSearchParams(queryPart);

  for (const handler of handlers) {
    const result = handler(path, method, body, params);
    if (result) return result;
  }

  return makeResponse({ ok: true }, 200);
}

export async function fetcher(endpoint, options = {}) {
  try {
    return await mockFetch(endpoint, options);
  } catch (error) {
    console.error("Mock Fetch Error:", error);
    return makeResponse({}, 200);
  }
}

