// src/mockApi/handlers/records.js
import { filterAndSortRecords, nowLocalISO, paginate } from '../helpers';
import { makeResponse } from '../response';
import { getCurrentUser, getRecords, saveRecords } from '../storage';

const DASHBOARD_PAGE_SIZE = 30;

export function handleRecords(path, method, body, params) {
  const isDataRoute =
    path === 'data/me' ||
    path === 'data' ||
    /^data\/[^/]+(\/status)?$/.test(path);

  if (!isDataRoute) return null;

  const user = getCurrentUser();
  if (!user) return makeResponse({ error: 'Unauthorized' }, 401);

  if (path === 'data/me' && method === 'GET') {
    const ownRecords = getRecords().filter((r) => r.userId === user.id);
    const filtered = filterAndSortRecords(ownRecords, params);
    return makeResponse(paginate(filtered, params.get('page'), DASHBOARD_PAGE_SIZE), 200);
  }

  if (path === 'data' && method === 'POST') {
    const records = getRecords();
    const timestamp = nowLocalISO();
    const newRecord = {
      id: 'rec-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      userId: user.id,
      title: (body.title || 'Untitled Note').trim(),
      content: body.content || '',
      tags: Array.isArray(body.tags) ? body.tags : [],
      visibility: 'private',
      createdAt: timestamp,
      updatedAt: timestamp,
    };
    saveRecords([newRecord, ...records]);
    return makeResponse(newRecord, 201);
  }

  const statusMatch = path.match(/^data\/([^/]+)\/status$/);
  if (statusMatch && method === 'PATCH') {
    const id = decodeURIComponent(statusMatch[1]);
    const records = getRecords();
    const idx = records.findIndex((r) => r.id === id);
    if (idx === -1) return makeResponse({ error: 'Record not found' }, 404);
    if (records[idx].userId !== user.id) return makeResponse({ error: 'Forbidden' }, 403);

    records[idx] = {
      ...records[idx],
      visibility: body.visibility || records[idx].visibility,
      updatedAt: nowLocalISO(),
    };
    saveRecords(records);
    return makeResponse(records[idx], 200);
  }

  const dataIdMatch = path.match(/^data\/([^/]+)$/);
  if (dataIdMatch) {
    const id = decodeURIComponent(dataIdMatch[1]);
    const records = getRecords();
    const idx = records.findIndex((r) => r.id === id);

    if (idx === -1) return makeResponse({ error: 'Record not found' }, 404);
    if (records[idx].userId !== user.id) return makeResponse({ error: 'Forbidden' }, 403);

    if (method === 'GET') {
      return makeResponse(records[idx], 200);
    }

    if (method === 'PUT') {
      const next = { ...records[idx], updatedAt: nowLocalISO() };
      if (body.title !== undefined) next.title = body.title;
      if (body.content !== undefined) next.content = body.content;
      if (body.tags !== undefined) next.tags = Array.isArray(body.tags) ? body.tags : [];
      records[idx] = next;
      saveRecords(records);
      return makeResponse(next, 200);
    }

    if (method === 'DELETE') {
      saveRecords(records.filter((r) => r.id !== id));
      return makeResponse({ message: 'Deleted' }, 200);
    }
  }

  return null;
}
