// src/mockApi/handlers/records.js
import { DEFAULT_RECORDS } from '../data';
import { filterAndSortRecords, nowLocalISO, paginate } from '../helpers';
import { makeResponse } from '../response';
import { getRecords, saveRecords } from '../storage';

const DASHBOARD_PAGE_SIZE = 30;

export function handleRecords(path, method, body, params) {
  if (path === 'data/me' && method === 'GET') {
    const filtered = filterAndSortRecords(getRecords(), params);
    return makeResponse(paginate(filtered, params.get('page'), DASHBOARD_PAGE_SIZE), 200);
  }

  if (path === 'data' && method === 'POST') {
    const records = getRecords();
    const timestamp = nowLocalISO();
    const newRecord = {
      id: 'rec-' + Date.now(),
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
    if (idx !== -1) {
      records[idx] = {
        ...records[idx],
        visibility: body.visibility || records[idx].visibility,
        updatedAt: nowLocalISO(),
      };
      saveRecords(records);
      return makeResponse(records[idx], 200);
    }
    return makeResponse({ id, visibility: body.visibility || 'private', updatedAt: nowLocalISO() }, 200);
  }

  const dataIdMatch = path.match(/^data\/([^/]+)$/);
  if (dataIdMatch) {
    const id = decodeURIComponent(dataIdMatch[1]);
    const records = getRecords();
    const idx = records.findIndex((r) => r.id === id);

    if (method === 'GET') {
      return makeResponse(idx !== -1 ? records[idx] : records[0] || DEFAULT_RECORDS[0], 200);
    }

    if (method === 'PUT') {
      if (idx !== -1) {
        const next = { ...records[idx], updatedAt: nowLocalISO() };
        if (body.title !== undefined) next.title = body.title;
        if (body.content !== undefined) next.content = body.content;
        if (body.tags !== undefined) next.tags = Array.isArray(body.tags) ? body.tags : [];
        records[idx] = next;
        saveRecords(records);
        return makeResponse(next, 200);
      }
      return makeResponse({ id, ...body, updatedAt: nowLocalISO() }, 200);
    }

    if (method === 'DELETE') {
      saveRecords(records.filter((r) => r.id !== id));
      return makeResponse({ message: 'Deleted' }, 200);
    }
  }

  return null;
}

