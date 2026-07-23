import mongoose from 'mongoose';

const donationSchema = new mongoose.Schema({
  donor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  ngo: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  foodName: { type: String, required: true },
  category: { type: String, enum: ['cooked', 'raw', 'bakery', 'dairy', 'fruits', 'vegetables', 'packaged', 'beverages', 'other'] },
  vegNonVeg: { type: String, enum: ['veg', 'nonveg'] },
  quantity: { type: Number, required: true },
  meals: { type: Number, required: true },
  description: { type: String },
  prepTime: { type: Date },
  expiryTime: { type: Date, required: true },
  packaging: { type: String, enum: ['sealed', 'covered', 'open', 'boxed'] },
  storageMethod: { type: String, enum: ['refrigerated', 'room-temp', 'frozen', 'heated'] },
  temperature: { type: Number },
  pickupAddress: { type: String, required: true },
  pickupWindowStart: { type: Date },
  pickupWindowEnd: { type: Date },
  specialInstructions: { type: String },
  images: [{ type: String }],
  status: { type: String, enum: ['posted', 'matched', 'accepted', 'preparing', 'picked-up', 'delivered', 'completed', 'cancelled', 'expired'], default: 'posted', index: true },
  expiryPriority: { type: String, enum: ['high', 'medium', 'low'], default: 'low' },
  matchScore: { type: Number },
  matchReasons: [{ type: String }],
  isReserved: { type: Boolean, default: false },
  reservedAt: { type: Date },
  qrCode: { type: String }
}, { timestamps: true });

export default mongoose.model('Donation', donationSchema);
