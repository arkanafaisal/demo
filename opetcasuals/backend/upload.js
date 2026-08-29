import express from 'express';
import multer from 'multer';
import sharp from 'sharp';
import crypto from 'crypto';
import path from 'path';
import { S3Client, PutObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3';
import { requireAuth } from './auth.js';

const router = express.Router();

// S3 Client Setup
const s3Client = new S3Client({
  region: 'auto',
  endpoint: process.env.S3_ENDPOINT,
  credentials: {
    accessKeyId: process.env.ACCESS_KEY_ID,
    secretAccessKey: process.env.SECRET_ACCESS_KEY,
  },
});

const BUCKET_NAME = 'opetcasuals'; // from test script
const PUBLIC_URL = process.env.R2_PUBLIC_URL || ''; // To be filled in .env

// Multer setup (memory storage)
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB max
  },
  fileFilter: (req, file, cb) => {
    const allowedMimeTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (allowedMimeTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('err_format_invalid'));
    }
  }
});

// Middleware to catch multer errors cleanly
const handleUpload = (req, res, next) => {
  upload.single('image')(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({ message: 'err_too_large' });
      }
      return res.status(400).json({ message: err.code });
    } else if (err) {
      return res.status(400).json({ message: err.message });
    }
    next();
  });
};

router.post('/upload', requireAuth, handleUpload, async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'err_no_file' });
    }

    // Process image with Sharp
    const processedImageBuffer = await sharp(req.file.buffer)
      .resize({ width: 1200, withoutEnlargement: true }) // Max width 1200px
      .webp({ quality: 80 }) // Compress to WEBP
      .toBuffer();

    // Check size after compression (just in case, though sharp webp usually drops it < 1MB)
    if (processedImageBuffer.length > 1024 * 1024) {
      return res.status(400).json({ message: 'err_too_large' });
    }

    // Generate unique filename
    const fileHash = crypto.randomBytes(16).toString('hex');
    const filename = `products/${fileHash}.webp`;

    // Upload to Cloudflare R2
    const putCmd = new PutObjectCommand({
      Bucket: BUCKET_NAME,
      Key: filename,
      Body: processedImageBuffer,
      ContentType: 'image/webp',
    });

    await s3Client.send(putCmd);

    // Return the public URL
    const imageUrl = PUBLIC_URL ? `${PUBLIC_URL}/${filename}` : `/api/images/${filename}`;

    res.json({ url: imageUrl });

  } catch (error) {
    console.error('Upload Error:', error);
    res.sendStatus(500);
  }
});

router.get(/^\/images\/(.+)$/, async (req, res) => {
  try {
    const key = req.params[0];
    const getCmd = new GetObjectCommand({
      Bucket: BUCKET_NAME,
      Key: key,
    });
    
    const data = await s3Client.send(getCmd);
    res.setHeader('Content-Type', data.ContentType);
    data.Body.pipe(res);
  } catch (error) {
    res.status(404).send('Gambar tidak ditemukan');
  }
});

export default router;
