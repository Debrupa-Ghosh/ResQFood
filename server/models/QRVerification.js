import mongoose from 'mongoose';

const qrVerificationSchema = new mongoose.Schema({
  donation: { type: mongoose.Schema.Types.ObjectId, ref: 'Donation', index: true },
  pickupCode: { type: String, unique: true },
  deliveryCode: { type: String, unique: true },
  pickupVerified: { type: Boolean, default: false },
  deliveryVerified: { type: Boolean, default: false },
  pickupAt: Date,
  deliveryAt: Date
});

export default mongoose.model('QRVerification', qrVerificationSchema);
