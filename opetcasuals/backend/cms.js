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
        isSoldOut: row.is_sold_out ? 'true' : 'false', 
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
  const { storeSettings, products } = req.body;
  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();

    if (storeSettings) {
      await connection.query('UPDATE store_settings SET data = ? WHERE id = 1', [JSON.stringify(storeSettings)]);
    }

    if (Array.isArray(products)) {
      const [existingRows] = await connection.query('SELECT id FROM products');
      const existingIds = existingRows.map(r => r.id);
      const incomingIds = [];

      for (let i = 0; i < products.length; i++) {
        const prod = products[i];
        const id = (prod.id && String(prod.id).trim() !== '') ? prod.id : crypto.randomUUID();
        incomingIds.push(id);
        
        const isSoldOut = prod.isSoldOut === 'true' || prod.isSoldOut === true;
        
        const query = `
          INSERT INTO products (id, name, size, is_sold_out, shopee_link, whatsapp, plus, minus, images, order_index)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          ON DUPLICATE KEY UPDATE
            name = VALUES(name),
            size = VALUES(size),
            is_sold_out = VALUES(is_sold_out),
            shopee_link = VALUES(shopee_link),
            whatsapp = VALUES(whatsapp),
            plus = VALUES(plus),
            minus = VALUES(minus),
            images = VALUES(images),
            order_index = VALUES(order_index)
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
          JSON.stringify(prod.images || []),
          i
        ];

        await connection.query(query, params);
      }

      const idsToDelete = existingIds.filter(id => !incomingIds.includes(id));
      if (idsToDelete.length > 0) {
        await connection.query('DELETE FROM products WHERE id IN (?)', [idsToDelete]);
      }
    }

    await connection.commit();
    res.sendStatus(200);
  } catch (error) {
    await connection.rollback();
    console.error(error);
    res.sendStatus(500);
  } finally {
    connection.release();
  }
});

export default router;
