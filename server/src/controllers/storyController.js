const mongoose = require('mongoose');
const Story = require('../models/Story');

async function getStories(req, res, next) {
  try {
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 9, 1), 30);
    const search = String(req.query.search || '').trim();
    const filter = { isPublished: true };

    if (search) {
      const safe = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.$or = [
        { title: { $regex: safe, $options: 'i' } },
        { summary: { $regex: safe, $options: 'i' } },
        { authorName: { $regex: safe, $options: 'i' } }
      ];
    }

    const [stories, total] = await Promise.all([
      Story.find(filter).select('-content').sort({ publishedAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
      Story.countDocuments(filter)
    ]);

    res.json({
      success: true,
      data: stories,
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit) }
    });
  } catch (error) { next(error); }
}

async function getStoryById(req, res, next) {
  try {
    const identifier = req.params.id;
    const story = mongoose.isValidObjectId(identifier)
      ? await Story.findOne({ _id: identifier, isPublished: true }).lean()
      : await Story.findOne({ slug: identifier, isPublished: true }).lean();

    if (!story) return res.status(404).json({ success: false, message: 'Story not found.' });
    res.json({ success: true, data: story });
  } catch (error) { next(error); }
}

module.exports = { getStories, getStoryById };
