const mongoose = require('mongoose');

const storySchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 160 },
  slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
  summary: { type: String, required: true, trim: true, maxlength: 400 },
  content: { type: String, required: true },
  coverImage: { type: String, default: '' },
  authorName: { type: String, default: 'Editorial Team', trim: true },
  publishedAt: { type: Date, default: Date.now },
  isPublished: { type: Boolean, default: true }
}, { timestamps: true });

storySchema.index({ isPublished: 1, publishedAt: -1 });
storySchema.index({ title: 'text', summary: 'text', content: 'text' });

module.exports = mongoose.model('Story', storySchema);
