import express from 'express';
import crypto from 'crypto';
import { requireAuth } from './auth.js';
import { Product } from './models/Product.js';
import { Settings } from './models/Settings.js';

const router = express.Router();

// Simple In-Memory Cache
let cmsCache = null;

// Reset cache completely every 30 minutes to prevent stale data / cache lock
setInterval(() => {
  cmsCache = null;
}, 1000 * 60 * 30);

router.get('/cms', async (req, res) => {
  try {
    if (cmsCache) {
      return res.json(cmsCache);
    }

    const settingsDoc = await Settings.findOne({});
    const storeSettings = settingsDoc ? settingsDoc.data : {};

    const productsDocs = await Product.find({}).sort({ order_index: 1 });
    
    const products = productsDocs.map(row => ({
      id: row.id,
      name: row.name,
      size: row.size,
      isSoldOut: !!row.isSoldOut, 
      shopeeLink: row.shopeeLink,
      whatsapp: row.whatsapp,
      plus: row.plus || [],
      minus: row.minus || [],
      images: row.images || []
    }));

    cmsCache = { storeSettings, products };
    res.json(cmsCache);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch CMS data' });
  }
});

router.post('/cms/save', requireAuth, async (req, res) => {
  const { storeSettings } = req.body;

  try {
    if (storeSettings) {
      await Settings.findOneAndUpdate(
        {}, 
        { data: storeSettings }, 
        { upsert: true, new: true, setDefaultsOnInsert: true }
      );
    }
    cmsCache = null; // Invalidate cache
    res.sendStatus(200);
  } catch (error) {
    console.error(error);
    res.sendStatus(500);
  }
});

// Add product
router.post('/products', requireAuth, async (req, res) => {
  const prod = req.body;
  // SECURITY: Always generate a highly secure UUID on the backend to prevent collisions and spoofing
  const id = crypto.randomUUID();
  const isSoldOut = prod.isSoldOut === 'true' || prod.isSoldOut === true;
  
  try {
    const newProduct = await Product.create({
      id,
      name: prod.name || '',
      size: prod.size || '',
      isSoldOut: isSoldOut,
      shopeeLink: prod.shopeeLink || '',
      whatsapp: prod.whatsapp || '',
      plus: prod.plus || [],
      minus: prod.minus || [],
      images: prod.images || []
    });
    cmsCache = null; // Invalidate cache
    res.status(201).json({ success: true, data: newProduct });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error saat menyimpan produk' });
  }
});

// Update product
router.put('/products/:id', requireAuth, async (req, res) => {
  const id = req.params.id;
  const prod = req.body;
  const isSoldOut = prod.isSoldOut === 'true' || prod.isSoldOut === true;

  try {
    await Product.findOneAndUpdate(
      { id: id },
      {
        name: prod.name || '',
        size: prod.size || '',
        isSoldOut: isSoldOut,
        shopeeLink: prod.shopeeLink || '',
        whatsapp: prod.whatsapp || '',
        plus: prod.plus || [],
        minus: prod.minus || [],
        images: prod.images || []
      },
      { runValidators: true }
    );
    cmsCache = null; // Invalidate cache
    res.sendStatus(200);
  } catch (error) {
    console.error(error);
    res.sendStatus(500);
  }
});

// Delete product
router.delete('/products/:id', requireAuth, async (req, res) => {
  const id = req.params.id;

  try {
    await Product.findOneAndDelete({ id: id });
    cmsCache = null; // Invalidate cache
    res.sendStatus(200);
  } catch (error) {
    console.error(error);
    res.sendStatus(500);
  }
});

export default router;
