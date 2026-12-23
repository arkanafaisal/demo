// src/mockApi/handlers/public.js
import { DEFAULT_RECORDS } from '../data';
import { paginate } from '../helpers';
import { makeResponse } from '../response';
import { getRecords } from '../storage';

const PUBLIC_PAGE_SIZE = 10;

export function handlePublic(path, method, _body, params) {
  if (path === 'public/data' && method === 'POST') {
    const publicRecords = getRecords().filter((r) => r.visibility === 'public');
    const source =
      publicRecords.length > 0
        ? publicRecords
        : DEFAULT_RECORDS.filter((r) => r.visibility === 'public');
    return makeResponse(paginate(source, params.get('page'), PUBLIC_PAGE_SIZE), 200);
  }

  return null;
}

