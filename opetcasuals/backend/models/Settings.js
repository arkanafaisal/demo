import mongoose from 'mongoose';

const settingsSchema = new mongoose.Schema({
  data: { type: mongoose.Schema.Types.Mixed, default: {} }
});

export const Settings = mongoose.model('Settings', settingsSchema);
