import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, index: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['donor', 'ngo', 'admin'], default: 'donor' },
  avatar: { type: String },
  isVerified: { type: Boolean, default: function() { return this.role === 'donor'; } },
  isBlocked: { type: Boolean, default: false },
  profile: { type: mongoose.Schema.Types.Mixed },
  reliabilityScore: { type: Number, default: 100, min: 0, max: 100 },
  reliabilityBadge: { type: String, enum: ['gold', 'silver', 'bronze', 'none'], default: 'none' }
}, { timestamps: true });

userSchema.pre('save', async function() {
  if (!this.isModified('password')) return;
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

export default mongoose.model('User', userSchema);
