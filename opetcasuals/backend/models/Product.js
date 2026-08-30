import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  size: { type: String, default: '' },
  isSoldOut: { type: Boolean, default: false },
  shopeeLink: { type: String, default: '' },
  whatsapp: { type: String, default: '' },
  plus: { type: [String], default: [] },
  minus: { type: [String], default: [] },
  images: { type: [String], default: [] },
  order_index: { type: Number, default: 0 }
}, {
  timestamps: true
});

export const Product = mongoose.model('Product', productSchema);
