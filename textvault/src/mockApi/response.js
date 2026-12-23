// src/mockApi/response.js

export function makeResponse(data, status = 200) {
  const payload = data;
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => payload,
    text: async () => (typeof payload === 'string' ? payload : JSON.stringify(payload)),
    clone: () => makeResponse(payload, status),
  };
}

