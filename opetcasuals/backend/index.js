import express from 'express';
import cors from 'cors';
import session from 'express-session';
import dotenv from 'dotenv';
import connectDB from './db.js';
import authRoutes from './auth.js';
import cmsRoutes from './cms.js';
import uploadRoutes from './upload.js';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import { Product } from './models/Product.js';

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

// Intercept product routes to serve dynamic Open Graph meta tags for WhatsApp previews
app.get('/product/:id', async (req, res, next) => {
  try {
    const product = await Product.findOne({ id: req.params.id });
    if (!product) {
      return next(); // Fallback to standard index.html if not found
    }
    
    // Read the static index.html
    const indexPath = path.join(__dirname, '../dist/index.html');
    if (!fs.existsSync(indexPath)) return next();
    
    let html = fs.readFileSync(indexPath, 'utf8');
    
    // Construct OG tags
    const ogTags = `
      <meta property="og:title" content="${product.name} | Opet Casuals" />
      <meta property="og:description" content="Ukuran: ${product.size || '-'} | Status: ${product.isSoldOut ? 'Terjual' : 'Tersedia'}" />
      ${product.images[0] ? `<meta property="og:image" content="${product.images[0]}" />` : ''}
      <meta property="og:url" content="${req.protocol}://${req.get('host')}/product/${product.id}" />
      <meta property="og:type" content="product" />
      <meta name="twitter:card" content="summary_large_image" />
    `;
    
    // Inject just before </head>
    html = html.replace('</head>', ogTags + '</head>');
    res.send(html);
  } catch (error) {
    console.error('Error generating preview for product:', error);
    next();
  }
});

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

// Connect to MongoDB then start server
connectDB().then(() => {
  app.listen(port, () => {
    console.log(`Backend server running on http://localhost:${port}`);
  });
});
