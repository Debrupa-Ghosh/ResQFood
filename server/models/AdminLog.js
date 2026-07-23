import mongoose from 'mongoose';

const adminLogSchema = new mongoose.Schema({
  admin: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  action: String,
  target: mongoose.Schema.Types.ObjectId,
  targetModel: String,
  details: String,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('AdminLog', adminLogSchema);
