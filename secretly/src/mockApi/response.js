// src/mockApi/response.js

export function makeResult(payload, status = 200) {
  const ok = status >= 200 && status < 300;
  const response = {
    ok,
    status,
    json: async () => payload,
    text: async () => (typeof payload === 'string' ? payload : JSON.stringify(payload)),
    clone: () => makeResult(payload, status).response,
  };
  const result =
    payload && typeof payload === 'object'
      ? { success: ok, ...payload }
      : { success: ok, message: typeof payload === 'string' ? payload : undefined };
  return { response, result };
}

