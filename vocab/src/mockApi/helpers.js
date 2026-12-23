// src/mockApi/helpers.js

export const GUEST_QUIZ_BANK = [
  { id: 'q1', word: 'Ephemeral', options: ['Lasting forever', 'Short-lived', 'Extremely loud', 'Deeply hidden'], answer: 'Short-lived' },
  { id: 'q2', word: 'Ubiquitous', options: ['Rarely seen', 'Present everywhere', 'Very fragile', 'Strictly private'], answer: 'Present everywhere' },
  { id: 'q3', word: 'Pragmatic', options: ['Idealistic', 'Practical and realistic', 'Overly dramatic', 'Indecisive'], answer: 'Practical and realistic' },
  { id: 'q4', word: 'Resilient', options: ['Quick to recover', 'Easily broken', 'Slow to act', 'Unwilling to change'], answer: 'Quick to recover' },
  { id: 'q5', word: 'Candid', options: ['Secretive', 'Truthful and direct', 'Confusing', 'Hesitant'], answer: 'Truthful and direct' },
  { id: 'q6', word: 'Eloquent', options: ['Fluent and persuasive', 'Quiet and shy', 'Careless', 'Harsh'], answer: 'Fluent and persuasive' },
  { id: 'q7', word: 'Meticulous', options: ['Reckless', 'Very careful with details', 'Forgetful', 'Ordinary'], answer: 'Very careful with details' },
  { id: 'q8', word: 'Altruistic', options: ['Selfish', 'Selflessly concerned for others', 'Aggressive', 'Skeptical'], answer: 'Selflessly concerned for others' },
];

export function generateId(prefix = 'id') {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function getPublicQuizQuestions() {
  return GUEST_QUIZ_BANK.map(({ answer: _answer, ...q }) => q);
}

export function pickRandomQuestion() {
  const item = GUEST_QUIZ_BANK[Math.floor(Math.random() * GUEST_QUIZ_BANK.length)];
  const { answer: _answer, ...publicQ } = item;
  return publicQ;
}

export function checkQuizAnswer(questionId, selectedAnswer) {
  const item = GUEST_QUIZ_BANK.find((q) => q.id === questionId);
  if (!item) return { correct: false, correctAnswer: null };
  return {
    correct: item.answer === selectedAnswer,
    correctAnswer: item.answer,
  };
}

