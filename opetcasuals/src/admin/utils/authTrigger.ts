export type RetryCallback = () => void;

let authListener: ((retry: RetryCallback) => void) | null = null;
let currentToken: string | null = null;

export const setAuthListener = (listener: (retry: RetryCallback) => void) => {
  authListener = listener;
};

export const triggerAuth = (retry: RetryCallback) => {
  if (authListener) {
    authListener(retry);
  } else {
    alert('Authentication required. Please login.');
  }
};

export const setSessionToken = (token: string | null) => {
  currentToken = token;
};

export const getSessionToken = () => {
  return currentToken;
};
