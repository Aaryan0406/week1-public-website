const router = require('express').Router();
const { getStories, getStoryById } = require('../controllers/storyController');

// Public read-only routes. Do not attach authentication middleware here.
router.get('/', getStories);
router.get('/:id', getStoryById);

module.exports = router;
