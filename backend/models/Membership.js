import mongoose from 'mongoose';

const MembershipSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  userName: String,
  planName: String,
  planType: { type: String, enum: ['Basic', 'Premium', 'Elite'] },
  price: Number,
  purchaseDate: { type: Date, default: Date.now },
  expiryDate: Date,
  autoRenew: { type: Boolean, default: false },
  status: { type: String, default: 'active' },
  features: [String],
});

export default mongoose.model('Membership', MembershipSchema);
