import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      dbName: process.env.DB_NAME || 'opetcasuals_db',
    });
    console.log(`[MongoDB] Berhasil terhubung ke Atlas: ${conn.connection.host}`);
  } catch (error) {
    console.error(`[MongoDB] Gagal terhubung:`, error.message);
    process.exit(1);
  }
};

export default connectDB;
