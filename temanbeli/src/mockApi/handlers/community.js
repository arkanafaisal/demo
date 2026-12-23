// src/mockApi/handlers/community.js
import { generateId, makeRes } from '../helpers';
import { KEYS, getCurrentUser, getList, saveList } from '../storage';

export function handleCommunity(path, method, body, params) {
  if (path === '/community' && method === 'GET') {
    let list = getList(KEYS.COMMUNITY);
    const q = (params.get('q') || '').trim().toLowerCase();
    const category = params.get('category') || '';
    const status = params.get('status') || '';
    if (q) list = list.filter((c) => (c.judul || '').toLowerCase().includes(q));
    if (category) list = list.filter((c) => c.kategoriKey === category);
    if (status) list = list.filter((c) => c.status === status);
    return makeRes(list, 200);
  }

  if (path === '/community' && method === 'POST') {
    const user = getCurrentUser();
    if (!user) return makeRes(null, 401);
    const item = {
      id: generateId('com'),
      ...body,
      authorId: user.id,
      authorName: user.name,
      likes: [],
      status: 'active',
      createdAt: new Date().toISOString(),
    };
    saveList(KEYS.COMMUNITY, [item, ...getList(KEYS.COMMUNITY)]);
    return makeRes(item, 201);
  }

  const subMatch = path.match(/^\/community\/([^/]+)\/(comments|like)$/);
  if (subMatch) {
    const [, rawId, sub] = subMatch;
    const id = decodeURIComponent(rawId);
    const list = getList(KEYS.COMMUNITY);
    const idx = list.findIndex((c) => c.id === id);
    if (idx === -1) return makeRes(null, 404);
    const user = getCurrentUser();

    if (sub === 'comments') {
      if (method === 'GET') {
        return makeRes(getList(KEYS.COMMUNITY_COMMENTS).filter((c) => c.communityId === id), 200);
      }
      if (method === 'POST') {
        if (!user) return makeRes(null, 401);
        const comment = {
          id: generateId('ccm'),
          communityId: id,
          userId: user.id,
          userName: user.name,
          text: body?.text || '',
          createdAt: new Date().toISOString(),
        };
        saveList(KEYS.COMMUNITY_COMMENTS, [comment, ...getList(KEYS.COMMUNITY_COMMENTS)]);
        return makeRes(comment, 201);
      }
    }

    if (sub === 'like' && method === 'POST') {
      if (!user) return makeRes(null, 401);
      const likes = list[idx].likes || [];
      const exists = likes.includes(user.id);
      list[idx] = { ...list[idx], likes: exists ? likes.filter((u) => u !== user.id) : [...likes, user.id] };
      saveList(KEYS.COMMUNITY, list);
      return makeRes(list[idx], 200);
    }
  }

  const idMatch = path.match(/^\/community\/([^/]+)$/);
  if (idMatch) {
    const id = decodeURIComponent(idMatch[1]);
    const list = getList(KEYS.COMMUNITY);
    const idx = list.findIndex((c) => c.id === id);
    if (idx === -1) return makeRes(null, 404);

    if (method === 'GET') {
      return makeRes(
        {
          ...list[idx],
          comments: getList(KEYS.COMMUNITY_COMMENTS).filter((c) => c.communityId === id),
        },
        200
      );
    }
    if (method === 'PUT') {
      list[idx] = { ...list[idx], ...body, updatedAt: new Date().toISOString() };
      saveList(KEYS.COMMUNITY, list);
      return makeRes(list[idx], 200);
    }
    if (method === 'DELETE') {
      const action = params.get('action');
      if (action === 'restore') {
        list[idx] = { ...list[idx], status: 'active' };
        saveList(KEYS.COMMUNITY, list);
      } else {
        saveList(KEYS.COMMUNITY, list.filter((c) => c.id !== id));
        saveList(KEYS.COMMUNITY_COMMENTS, getList(KEYS.COMMUNITY_COMMENTS).filter((c) => c.communityId !== id));
      }
      return makeRes(null, 200);
    }
  }

  return null;
}

