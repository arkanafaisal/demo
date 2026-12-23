// src/mockApi/mockSocket.js
import { checkQuizAnswer, pickRandomQuestion } from './helpers';
import { getCurrentUser, getUsers, saveUsers } from './storage';

export function createMockSocket() {
  const listeners = {};
  let currentQuestion = null;

  const trigger = (event, payload) => {
    (listeners[event] || []).forEach((fn) => fn(payload));
  };

  const socket = {
    disconnected: false,
    on(event, handler) {
      if (!listeners[event]) listeners[event] = [];
      listeners[event].push(handler);
      return socket;
    },
    connect() {
      socket.disconnected = false;
      setTimeout(() => trigger('connect'), 80);
      return socket;
    },
    disconnect() {
      socket.disconnected = true;
      trigger('disconnect');
      return socket;
    },
    emit(event, payload) {
      if (event === 'request_question') {
        setTimeout(() => {
          currentQuestion = pickRandomQuestion();
          trigger('new_question', currentQuestion);
        }, 120);
      }

      if (event === 'submit_answer' || event === 'answer') {
        const selected = typeof payload === 'string' ? payload : payload?.answer;
        const qId = payload?.questionId || currentQuestion?.id;
        const { correct, correctAnswer } = checkQuizAnswer(qId, selected);

        const user = getCurrentUser();
        let score = user?.score || 0;
        let streak = user?.streak || 0;

        if (user) {
          score = correct ? score + 10 : score;
          streak = correct ? streak + 1 : 0;
          saveUsers(
            getUsers().map((u) => (u.id === user.id ? { ...u, score, streak } : u))
          );
        }

        setTimeout(() => {
          trigger('answer_result', {
            correct,
            correctAnswer,
            correctAnswerText: correctAnswer,
            score,
            streak,
          });
        }, 150);
      }
      return socket;
    },
  };

  // Auto-connect like socket.io-client does
  setTimeout(() => {
    if (!socket.disconnected) trigger('connect');
  }, 80);

  return socket;
}

