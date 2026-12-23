// src/mockApi/helpers.js
import { VOCAB_POOL } from './vocabPool';

const questionLookup = new Map();

export function generateId(prefix = 'id') {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function buildQuestion(index) {
  const [word, answer] = VOCAB_POOL[index];
  const distractors = new Set();

  while (distractors.size < 3) {
    const randIdx = Math.floor(Math.random() * VOCAB_POOL.length);
    if (randIdx !== index) {
      distractors.add(VOCAB_POOL[randIdx][1]);
    }
  }

  const options = [answer, ...distractors].sort(() => Math.random() - 0.5);
  const answerIndex = options.indexOf(answer);
  const id = `q-${index}-${Date.now()}`;
  questionLookup.set(id, answer);

  // Keep lookup map bounded
  if (questionLookup.size > 100) {
    const firstKey = questionLookup.keys().next().value;
    questionLookup.delete(firstKey);
  }

  return { id, vocab: word, choices: options, answerIndex };
}

export function getPublicQuizQuestions(count = 10) {
  const indices = Array.from({ length: VOCAB_POOL.length }, (_, i) => i)
    .sort(() => Math.random() - 0.5)
    .slice(0, count);
  return indices.map(buildQuestion);
}

export function pickRandomQuestion() {
  const idx = Math.floor(Math.random() * VOCAB_POOL.length);
  return buildQuestion(idx);
}

export function checkQuizAnswer(questionId, selectedAnswer) {
  const correctAnswer = questionLookup.get(questionId) || null;
  if (!correctAnswer) return { correct: false, correctAnswer: null };
  return {
    correct: correctAnswer === selectedAnswer,
    correctAnswer,
  };
}
