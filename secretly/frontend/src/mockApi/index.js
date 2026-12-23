// src/mockApi/index.js
import { parseBody } from './helpers';
import { makeResult } from './response';
import { handleAuth } from './handlers/auth';
import { handleUsers } from './handlers/users';
import { handleMessages } from './handlers/messages';
import { handlePublic } from './handlers/public';

const handlers = [handleAuth, handleUsers, handleMessages, handlePublic];

export async function mockFetch(endpoint, options = {}) {
  await new Promise((resolve) => setTimeout(resolve, 160));

  const method = (options.method || 'GET').toUpperCase();
  const body = parseBody(options.body);
  const [pathPart, queryPart = ''] = endpoint.split('?');
  const path = pathPart.startsWith('/') ? pathPart : `/${pathPart}`;
  const params = new URLSearchParams(queryPart);

  for (const handler of handlers) {
    const out = handler(path, method, body, params);
    if (out) return out;
  }

  return makeResult({ message: 'OK' }, 200);
}

