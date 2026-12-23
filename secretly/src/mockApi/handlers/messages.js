// src/mockApi/handlers/messages.js
import { filterAndSortMessages } from '../helpers';
import { makeResult } from '../response';
import { getCurrentUser, getMessages, saveMessages } from '../storage';

export function handleMessages(path, method, body, params) {
  if (path === '/messages/me' && method === 'GET') {
    const user = getCurrentUser();
    if (!user) return makeResult({ message: 'Unauthorized' }, 401);

    const own = getMessages().filter((m) => m.userId === user.id);
    const filtered = filterAndSortMessages(own, params);
    return makeResult({ data: filtered }, 200);
  }

  const msgMatch = path.match(/^\/messages\/([^/]+)$/);
  if (msgMatch && (method === 'PATCH' || method === 'DELETE')) {
    const user = getCurrentUser();
    if (!user) return makeResult({ message: 'Unauthorized' }, 401);

    const id = decodeURIComponent(msgMatch[1]);
    const messages = getMessages();
    const idx = messages.findIndex((m) => m.id === id);
    if (idx === -1) return makeResult({ message: 'Message not found.' }, 404);
    if (messages[idx].userId !== user.id) return makeResult({ message: 'Forbidden.' }, 403);

    if (method === 'PATCH') {
      const updated = { ...messages[idx], ...body, updatedAt: new Date().toISOString() };
      messages[idx] = updated;
      saveMessages(messages);
      return makeResult({ data: updated, message: 'Message updated.' }, 200);
    }

    if (method === 'DELETE') {
      saveMessages(messages.filter((m) => m.id !== id));
      return makeResult({ message: 'Message deleted.' }, 200);
    }
  }

  return null;
}

