// src/mockApi/handlers/patungan.js
import { generateId, makeRes } from '../helpers';
import { KEYS, getCurrentUser, getList, saveList } from '../storage';

export function handlePatungan(path, method, body, params) {
  if (path === '/patungan' && method === 'GET') {
    let list = getList(KEYS.PATUNGAN);
    const q = (params.get('q') || '').trim().toLowerCase();
    const category = params.get('category') || '';
    const hostId = params.get('hostId') || '';
    const status = params.get('status') || '';

    if (q) list = list.filter((p) => (p.title || '').toLowerCase().includes(q));
    if (category) list = list.filter((p) => p.category === category);
    if (hostId) list = list.filter((p) => p.hostId === hostId);
    if (status) list = list.filter((p) => p.status === status);
    return makeRes(list, 200);
  }

  if (path === '/patungan' && method === 'POST') {
    const user = getCurrentUser();
    if (!user) return makeRes(null, 401);
    const item = {
      id: generateId('ptg'),
      ...body,
      hostId: user.id,
      hostName: user.name,
      status: 'open',
      logs: [],
      createdAt: new Date().toISOString(),
    };
    saveList(KEYS.PATUNGAN, [item, ...getList(KEYS.PATUNGAN)]);
    return makeRes(item, 201, 'Patungan berhasil dibuat.');
  }

  const subMatch = path.match(/^\/patungan\/([^/]+)\/(log|join|finish|status|participants|reviews|comments)(?:\/([^/]+))?$/);
  if (subMatch) {
    const [, rawId, sub, rawSubId] = subMatch;
    const id = decodeURIComponent(rawId);
    const list = getList(KEYS.PATUNGAN);
    const idx = list.findIndex((p) => p.id === id);
    if (idx === -1) return makeRes(null, 404, 'Patungan tidak ditemukan.');
    const user = getCurrentUser();

    if (sub === 'comments') {
      if (method === 'GET') {
        return makeRes(getList(KEYS.COMMENTS).filter((c) => c.patunganId === id), 200);
      }
      if (method === 'POST') {
        if (!user) return makeRes(null, 401);
        const comment = {
          id: generateId('cmt'),
          patunganId: id,
          userId: user.id,
          userName: user.name,
          text: body?.text || '',
          createdAt: new Date().toISOString(),
        };
        saveList(KEYS.COMMENTS, [comment, ...getList(KEYS.COMMENTS)]);
        return makeRes(comment, 201);
      }
    }

    if (sub === 'participants') {
      const participants = getList(KEYS.PARTICIPANTS);
      if (method === 'GET') {
        return makeRes(participants.filter((pt) => pt.patunganId === id), 200);
      }
      if (rawSubId && method === 'PATCH') {
        const ptId = decodeURIComponent(rawSubId);
        const updated = participants.map((pt) =>
          pt.id === ptId ? { ...pt, status: body?.status || pt.status } : pt
        );
        saveList(KEYS.PARTICIPANTS, updated);
        return makeRes(updated.find((pt) => pt.id === ptId) || null, 200);
      }
      if (rawSubId && method === 'DELETE') {
        const ptId = decodeURIComponent(rawSubId);
        saveList(KEYS.PARTICIPANTS, participants.filter((pt) => pt.id !== ptId));
        return makeRes(null, 200);
      }
    }

    if (sub === 'join' && method === 'POST') {
      if (!user) return makeRes(null, 401);
      const quota = Number(body?.quota) || 1;
      const pt = {
        id: generateId('prt'),
        patunganId: id,
        userId: user.id,
        userName: user.name,
        quota,
        status: 'pending',
        createdAt: new Date().toISOString(),
      };
      saveList(KEYS.PARTICIPANTS, [pt, ...getList(KEYS.PARTICIPANTS)]);
      list[idx] = { ...list[idx], currentQuota: (Number(list[idx].currentQuota) || 0) + quota };
      saveList(KEYS.PATUNGAN, list);
      return makeRes(pt, 201, 'Berhasil bergabung.');
    }

    if (sub === 'log' && method === 'POST') {
      const logs = [...(list[idx].logs || []), { text: body?.text || '', createdAt: new Date().toISOString() }];
      list[idx] = { ...list[idx], logs };
      saveList(KEYS.PATUNGAN, list);
      return makeRes(list[idx], 201);
    }

    if (sub === 'finish' && method === 'POST') {
      list[idx] = { ...list[idx], status: 'finished', proofLink: body?.proofLink || '' };
      saveList(KEYS.PATUNGAN, list);
      return makeRes(list[idx], 200);
    }

    if (sub === 'status' && method === 'PATCH') {
      list[idx] = { ...list[idx], status: body?.status || list[idx].status };
      saveList(KEYS.PATUNGAN, list);
      return makeRes(list[idx], 200);
    }

    if (sub === 'reviews' && method === 'POST') {
      if (!user) return makeRes(null, 401);
      const review = {
        id: generateId('rev'),
        patunganId: id,
        userId: user.id,
        userName: user.name,
        rating: body?.rating || 5,
        comment: body?.comment || '',
        createdAt: new Date().toISOString(),
      };
      saveList(KEYS.REVIEWS, [review, ...getList(KEYS.REVIEWS)]);
      return makeRes(review, 201);
    }
  }

  const idMatch = path.match(/^\/patungan\/([^/]+)$/);
  if (idMatch) {
    const id = decodeURIComponent(idMatch[1]);
    const list = getList(KEYS.PATUNGAN);
    const idx = list.findIndex((p) => p.id === id);
    if (idx === -1) return makeRes(null, 404, 'Patungan tidak ditemukan.');

    if (method === 'GET') {
      return makeRes(
        {
          ...list[idx],
          participants: getList(KEYS.PARTICIPANTS).filter((pt) => pt.patunganId === id),
          comments: getList(KEYS.COMMENTS).filter((c) => c.patunganId === id),
          reviews: getList(KEYS.REVIEWS).filter((r) => r.patunganId === id),
        },
        200
      );
    }
    if (method === 'PUT') {
      list[idx] = { ...list[idx], ...body, updatedAt: new Date().toISOString() };
      saveList(KEYS.PATUNGAN, list);
      return makeRes(list[idx], 200);
    }
    if (method === 'DELETE') {
      saveList(KEYS.PATUNGAN, list.filter((p) => p.id !== id));
      saveList(KEYS.PARTICIPANTS, getList(KEYS.PARTICIPANTS).filter((pt) => pt.patunganId !== id));
      saveList(KEYS.COMMENTS, getList(KEYS.COMMENTS).filter((c) => c.patunganId !== id));
      saveList(KEYS.REVIEWS, getList(KEYS.REVIEWS).filter((r) => r.patunganId !== id));
      return makeRes(null, 200);
    }
  }

  return null;
}

