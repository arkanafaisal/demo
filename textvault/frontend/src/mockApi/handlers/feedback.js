// src/mockApi/handlers/feedback.js
import { makeResponse } from '../response';

export function handleFeedback(path, method) {
  if (path === 'feedback' && method === 'POST') {
    return makeResponse({ message: 'Feedback received' }, 200);
  }

  return null;
}

