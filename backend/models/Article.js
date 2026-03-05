import mongoose from 'mongoose';

const ArticleSchema = new mongoose.Schema({
  title: String,
  category: String,
  content: String,
  author: { type: String, default: 'Admin' },
  image: String,
  tags: [String],
  views: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

export default mongoose.model('Article', ArticleSchema);
