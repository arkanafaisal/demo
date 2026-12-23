// src/mockApi/helpers.js

export function makeDate(daysAgo, hour = 10, minute = 0) {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  d.setHours(hour, minute, 0, 0);
  const tzOffset = d.getTimezoneOffset() * 60000;
  return new Date(d.getTime() - tzOffset).toISOString().slice(0, -1);
}

export function nowLocalISO() {
  const now = new Date();
  const tzOffset = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - tzOffset).toISOString().slice(0, -1);
}

export function parseBody(body) {
  if (!body) return {};
  if (typeof body === 'object') return body;
  try {
    return JSON.parse(body);
  } catch {
    return {};
  }
}

export function filterAndSortRecords(records, params) {
  let result = [...records];
  const search = (params.get('search') || '').trim().toLowerCase();
  const visibility = params.get('visibility') || '';
  const sort = params.get('sort') || '';

  if (search) {
    result = result.filter(
      (r) =>
        (r.title || '').toLowerCase().includes(search) ||
        (r.content || '').toLowerCase().includes(search) ||
        (r.tags || []).some((t) => t.toLowerCase().includes(search))
    );
  }

  if (visibility === 'public' || visibility === 'private') {
    result = result.filter((r) => r.visibility === visibility);
  }

  if (sort === 'oldest') {
    result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  } else if (sort === 'updated') {
    result.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
  } else {
    result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  return result;
}

export function paginate(items, pageParam, pageSize) {
  const page = Math.max(1, parseInt(pageParam || '1', 10));
  const start = (page - 1) * pageSize;
  // Return up to pageSize + 1 so the UI can detect hasNextPage cleanly
  return items.slice(start, start + pageSize + 1);
}

