import express from 'express';
import cors from 'cors';
import session from 'express-session';
import dotenv from 'dotenv';
import db from './db.js';
import authRoutes from './auth.js';
import cmsRoutes from './cms.js';
import uploadRoutes from './upload.js';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors({
  origin: 'http://localhost:5173', // Frontend URL
  credentials: true // Allow cookies
}));
app.use(express.json());

// Enable trust proxy so secure cookies work behind reverse proxies/tunnels
app.set('trust proxy', 1);

// Session Middleware
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    maxAge: 1000 * 60 * 60 * 24 // 24 jam
  }
}));

// API Routes
app.use('/api', authRoutes);
app.use('/api', cmsRoutes);
app.use('/api', uploadRoutes);

// Serve static frontend files
app.use(express.static(path.join(__dirname, '../dist')));

// SPA Fallback: always serve index.html for unknown GET requests
app.use((req, res, next) => {
  if (req.method === 'GET') {
    res.sendFile(path.join(__dirname, '../dist/index.html'));
  } else {
    next();
  }
});

// Init DB Migrations then Start Server
import { runMigrations } from './migrate.js';
runMigrations().then(() => {
  app.listen(port, () => {
    console.log(`Backend server running on http://localhost:${port}`);
  });
});
