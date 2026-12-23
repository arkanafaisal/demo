// src/mockApi/handlers/public.js
import { paginate } from '../helpers';
import { makeResponse } from '../response';
import { getRecords, getUsers } from '../storage';

const PUBLIC_PAGE_SIZE = 10;

export function handlePublic(path, method, body, params) {
  if (path === 'public/data' && method === 'POST') {
    const reqUsername = (body.username || '').trim().toLowerCase();
    const reqPublicKey = (body.publicKey || '').trim();

    if (!reqUsername || !reqPublicKey) {
      return makeResponse([], 200);
    }

    const targetUser = getUsers().find(
      (u) =>
        u.username.toLowerCase() === reqUsername &&
        u.publicKey &&
        u.publicKey === reqPublicKey
    );

    if (!targetUser) {
      return makeResponse([], 200);
    }

    const publicRecords = getRecords().filter(
      (r) => r.userId === targetUser.id && r.visibility === 'public'
    );
    return makeResponse(paginate(publicRecords, params.get('page'), PUBLIC_PAGE_SIZE), 200);
  }

  return null;
}
