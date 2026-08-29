import express from 'express';

const router = express.Router();

router.post('/login', (req, res) => {
  const { username, password } = req.body;

  const adminUsername = process.env.ADMIN_USERNAME;
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (username === adminUsername && password === adminPassword) {
    req.session.isAuthenticated = true;
    req.session.user = { username, role: 'admin' };

    return res.sendStatus(200);
  }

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
