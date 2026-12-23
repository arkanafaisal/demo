// src/mockApi/index.js
import { makeRes } from './helpers';
import { handleAuth } from './handlers/auth';
import { handleUsers } from './handlers/users';
import { handlePatungan } from './handlers/patungan';
import { handleCommunity } from './handlers/community';
import { handleHistory } from './handlers/history';
import { handleAdmin } from './handlers/admin';

const handlers = [handleAuth, handleAdmin, handleUsers, handlePatungan, handleCommunity, handleHistory];

export async function baseFetch(rawPath, method = 'GET', body = null) {
  await new Promise((resolve) => setTimeout(resolve, 140));

  const [pathPart, queryPart = ''] = rawPath.split('?');
  const path = pathPart.startsWith('/') ? pathPart : `/${pathPart}`;
  const params = new URLSearchParams(queryPart);
  const upperMethod = method.toUpperCase();

  for (const handler of handlers) {
    const res = handler(path, upperMethod, body, params);
    if (res) return res;
  }

  return makeRes(null, 200);
}

