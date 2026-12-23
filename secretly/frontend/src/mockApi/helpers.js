// src/mockApi/helpers.js

export function parseBody(body) {
  if (!body) return {};
  if (typeof body === 'object') return body;
  try {
    return JSON.parse(body);
  } catch {
    return {};
  }
}

export function generateId(prefix = 'id') {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function generatePublicId() {
  return Math.random().toString(36).slice(2, 10);
}

export function filterAndSortMessages(messages, params) {
  let result = [...messages];
  const filter = (params.get('filter') || params.get('status') || '').toLowerCase();
  const isPublic = params.get('isPublic');
  const isRead = params.get('isRead');
  const sort = (params.get('sort') || 'newest').toLowerCase();

  if (filter === 'public' || isPublic === 'true') {
    result = result.filter((m) => m.isPublic);
  } else if (filter === 'private' || isPublic === 'false') {
    result = result.filter((m) => !m.isPublic);
  }

  if (filter === 'read' || isRead === 'true') {
    result = result.filter((m) => m.isRead);
  } else if (filter === 'unread' || isRead === 'false') {
    result = result.filter((m) => !m.isRead);
  }

  if (sort === 'oldest') {
    result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  } else {
    result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  return result;
}

