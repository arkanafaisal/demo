import express from 'express';

const router = express.Router();

// Simple in-memory rate limiter for brute force protection
const failedAttempts = new Map();

// Cleanup old entries every 5 minutes to prevent memory leaks
setInterval(() => {
  const now = Date.now();
  for (const [ip, data] of failedAttempts.entries()) {
    if (now > data.blockedUntil && data.blockedUntil !== 0) {
      failedAttempts.delete(ip);
    }
  }
}, 1000 * 60 * 5);

router.post('/login', async (req, res) => {
  const ip = req.ip || req.connection.remoteAddress;
  const now = Date.now();

  // 1. Rate Limit Check
  const attemptData = failedAttempts.get(ip) || { count: 0, blockedUntil: 0 };
  if (attemptData.blockedUntil > now) {
    return res.sendStatus(429);
  }

  // 2. Artificial Delay (Tarpit) - 1 second delay to slow down brute force tools
  await new Promise(resolve => setTimeout(resolve, 1000));

  const { username, password } = req.body;
  const adminUsername = process.env.ADMIN_USERNAME;
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (username === adminUsername && password === adminPassword) {
    // Success: Clear failed attempts for this IP
    failedAttempts.delete(ip);

    req.session.isAuthenticated = true;
    req.session.user = { username, role: 'admin' };
    return res.sendStatus(200);
  }

  // Failed login: Increment attempts
  attemptData.count += 1;
  if (attemptData.count >= 10) {
    // Block for 5 minutes after 10 failed attempts (forgiving for typos)
    attemptData.blockedUntil = now + (1000 * 60 * 5);
  }
  failedAttempts.set(ip, attemptData);

  return res.sendStatus(401);
});

router.post('/logout', (req, res) => {
  req.session.destroy(err => {
    if (err) return res.sendStatus(500);
    res.clearCookie('connect.sid');
    return res.sendStatus(200);
  });
});

router.get('/verify', (req, res) => {
  if (req.session && req.session.isAuthenticated) {
    return res.sendStatus(200);
  }
  return res.sendStatus(401);
});

export const requireAuth = (req, res, next) => {
  if (req.session && req.session.isAuthenticated) {
    return next();
  }
  return res.sendStatus(401);
};

export default router;
