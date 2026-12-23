// src/mockApi/index.js
import { handleAuth } from './handlers/auth';
import { handleUsers } from './handlers/users';

const handlers = [handleAuth, handleUsers];

export async function fetchData(endpoint, method = 'GET', body = null) {
  await new Promise((resolve) => setTimeout(resolve, 140));

  const [pathPart, queryPart = ''] = endpoint.split('?');
  const path = pathPart.startsWith('/') ? pathPart : `/${pathPart}`;
  const params = new URLSearchParams(queryPart);
  const upperMethod = method.toUpperCase();

  for (const handler of handlers) {
    const res = handler(path, upperMethod, body, params);
    if (res) return res;
  }

  return { success: true, message: 'OK' };
}

