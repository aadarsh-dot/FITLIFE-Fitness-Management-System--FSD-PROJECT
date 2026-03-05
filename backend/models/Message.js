import mongoose from 'mongoose';

const MessageSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  userName: String,
  message: String,
  subject: String,
  recipient: { type: String, default: 'admin' },
  status: { type: String, default: 'unread' },
  reply: String,
  repliedAt: Date,
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model('Message', MessageSchema);
