// src/mockApi/handlers/public.js
import { paginate } from '../helpers';
import { makeResponse } from '../response';
import { getRecords, getUser } from '../storage';

const PUBLIC_PAGE_SIZE = 10;

export function handlePublic(path, method, body, params) {
  if (path === 'public/data' && method === 'POST') {
    const user = getUser();
    const reqUsername = (body.username || '').trim();
    const reqPublicKey = (body.publicKey || '').trim();

    if (
      !user ||
      !user.publicKey ||
      user.username !== reqUsername ||
      user.publicKey !== reqPublicKey
    ) {
      return makeResponse([], 200);
    }

    const publicRecords = getRecords().filter((r) => r.visibility === 'public');
    return makeResponse(paginate(publicRecords, params.get('page'), PUBLIC_PAGE_SIZE), 200);
  }

  return null;
}
