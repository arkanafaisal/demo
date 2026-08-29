import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import db from './db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const runMigrations = async () => {
  let connection;
  try {
    connection = await db.getConnection();
    
    // 1. Pastikan tabel history ada
    await connection.query(`
      CREATE TABLE IF NOT EXISTS _migrations_history (
        id INT AUTO_INCREMENT PRIMARY KEY,
        filename VARCHAR(255) NOT NULL UNIQUE,
        executed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // 2. Baca file di folder migrations
    const migrationsDir = path.join(__dirname, 'migrations');
    if (!fs.existsSync(migrationsDir)) {
      console.log('Tidak ada folder migrations. Melewati migrasi.');
      return;
    }

    const files = fs.readdirSync(migrationsDir)
      .filter(f => f.endsWith('.sql'))
      .sort(); // Pastikan berurutan (001, 002, dst)

    // 3. Cek mana yang sudah dieksekusi
    const [rows] = await connection.query('SELECT filename FROM _migrations_history');
    const executedFiles = rows.map(r => r.filename);

    for (const file of files) {
      if (!executedFiles.includes(file)) {
        console.log(`Menjalankan migrasi: ${file}...`);
        
        const filePath = path.join(migrationsDir, file);
        const sql = fs.readFileSync(filePath, 'utf8');

        // Execute SQL script
        await connection.query(sql);
        
        // Catat ke history
        await connection.query('INSERT INTO _migrations_history (filename) VALUES (?)', [file]);
        console.log(`Migrasi sukses: ${file}`);
      }
    }
    console.log('Semua migrasi database sudah sinkron.');
  } catch (error) {
    console.error('Error saat menjalankan migrasi:', error);
    throw error; // Berhentikan server jika migrasi gagal
  } finally {
    if (connection) connection.release();
  }
};
