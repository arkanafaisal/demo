// src/mockApi/handlers/public.js
import { generateId } from '../helpers';
import { makeResult } from '../response';
import { getMessages, getUsers, sanitizeUser, saveMessages } from '../storage';

export function handlePublic(path, method, body) {
  const profileMatch = path.match(/^\/users\/([^/]+)$/);
  if (profileMatch && method === 'GET') {
    const publicId = decodeURIComponent(profileMatch[1]);
    const user = getUsers().find((u) => u.publicId === publicId);
    if (!user) return makeResult({ message: 'Profile not found.' }, 404);

    const publicMessages = getMessages()
      .filter((m) => m.userId === user.id && m.isPublic)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    return makeResult(
      { data: { ...sanitizeUser(user), messages: publicMessages } },
      200
    );
  }

  const sendMatch = path.match(/^\/messages\/send\/([^/]+)$/);
  if (sendMatch && method === 'POST') {
    const publicId = decodeURIComponent(sendMatch[1]);
    const user = getUsers().find((u) => u.publicId === publicId);
    if (!user) return makeResult({ message: 'Profile not found.' }, 404);
    if (!user.allowMessages) {
      return makeResult({ message: 'This user is not accepting messages right now.' }, 403);
    }

    const newMessage = {
      id: generateId('msg'),
      userId: user.id,
      content: (body.content || body.message || '').trim(),
      reply: null,
      isRead: false,
      isPublic: false,
      createdAt: new Date().toISOString(),
    };

    saveMessages([newMessage, ...getMessages()]);
    return makeResult({ data: newMessage, message: 'Message sent!' }, 201);
  }

  return null;
}

