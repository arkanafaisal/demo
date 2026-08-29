import express from 'express';
import crypto from 'crypto';
import db from './db.js';
import { requireAuth } from './auth.js';

const router = express.Router();

router.get('/cms', async (req, res) => {
  try {
    const [settingsRows] = await db.query('SELECT data FROM store_settings WHERE id = 1');
    const storeSettings = settingsRows.length > 0 ? settingsRows[0].data : {};

    const [productsRows] = await db.query('SELECT * FROM products ORDER BY order_index ASC');
    
    const products = productsRows.map(row => {
      // mysql2 often auto-parses JSON, but we handle strings just in case
      const parseJson = (val) => typeof val === 'string' ? JSON.parse(val) : val;
      
      return {
        id: row.id,
        name: row.name,
        size: row.size,
        isSoldOut: !!row.is_sold_out, 
        shopeeLink: row.shopee_link,
        whatsapp: row.whatsapp,
        plus: parseJson(row.plus) || [],
        minus: parseJson(row.minus) || [],
        images: parseJson(row.images) || []
      };
    });

    res.json({ storeSettings, products });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch CMS data' });
  }
});

router.post('/cms/save', requireAuth, async (req, res) => {
  const { storeSettings } = req.body;
  const connection = await db.getConnection();

  try {
    if (storeSettings) {
      await connection.query('UPDATE store_settings SET data = ? WHERE id = 1', [JSON.stringify(storeSettings)]);
    }
    res.sendStatus(200);
  } catch (error) {
    console.error(error);
    res.sendStatus(500);
  } finally {
    connection.release();
  }
});

// Create new product
router.post('/products', requireAuth, async (req, res) => {
  const prod = req.body;
  const id = (prod.id && String(prod.id).trim() !== '') ? prod.id : crypto.randomUUID();
  const isSoldOut = prod.isSoldOut === 'true' || prod.isSoldOut === true;
  
  const query = `
    INSERT INTO products (id, name, size, is_sold_out, shopee_link, whatsapp, plus, minus, images)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;
  
  const params = [
    id,
    prod.name || '',
    prod.size || '',
    isSoldOut,
    prod.shopeeLink || '',
    prod.whatsapp || '',
    JSON.stringify(prod.plus || []),
    JSON.stringify(prod.minus || []),
    JSON.stringify(prod.images || [])
  ];

  try {
    await db.query(query, params);
    res.sendStatus(201);
  } catch (error) {
    console.error(error);
    res.sendStatus(500);
  }
});

// Update product
router.put('/products/:id', requireAuth, async (req, res) => {
  const id = req.params.id;
  const prod = req.body;
  const isSoldOut = prod.isSoldOut === 'true' || prod.isSoldOut === true;

  const query = `
    UPDATE products SET
      name = ?,
      size = ?,
      is_sold_out = ?,
      shopee_link = ?,
      whatsapp = ?,
      plus = ?,
      minus = ?,
      images = ?
    WHERE id = ?
  `;
  
  const params = [
    prod.name || '',
    prod.size || '',
    isSoldOut,
    prod.shopeeLink || '',
    prod.whatsapp || '',
    JSON.stringify(prod.plus || []),
    JSON.stringify(prod.minus || []),
    JSON.stringify(prod.images || []),
    id
  ];

  try {
    await db.query(query, params);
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
    await db.query('DELETE FROM products WHERE id = ?', [id]);
    res.sendStatus(200);
  } catch (error) {
    console.error(error);
    res.sendStatus(500);
  }
});

export default router;
