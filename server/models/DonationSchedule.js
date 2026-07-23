import mongoose from 'mongoose';

const donationScheduleSchema = new mongoose.Schema({
  donor: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  foodName: String,
  category: String,
  vegNonVeg: String,
  quantity: Number,
  meals: Number,
  recurrence: { type: String, enum: ['daily', 'weekly', 'biweekly', 'monthly'] },
  dayOfWeek: { type: Number, min: 0, max: 6 },
  time: String,
  isActive: { type: Boolean, default: true },
  nextRun: Date,
  lastRun: Date
}, { timestamps: true });

export default mongoose.model('DonationSchedule', donationScheduleSchema);
