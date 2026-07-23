import mongoose from 'mongoose';

const statusHistorySchema = new mongoose.Schema({
  donation: { type: mongoose.Schema.Types.ObjectId, ref: 'Donation', index: true },
  status: String,
  changedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  note: String,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('StatusHistory', statusHistorySchema);
