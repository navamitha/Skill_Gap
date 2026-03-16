const express = require('express');
const router = express.Router();
const { getRecommendations, getAllRecommendations } = require('../controllers/recommendationController');
const { protect } = require('../middleware/auth');

router.get('/', protect, getRecommendations);
router.get('/all', protect, getAllRecommendations);

module.exports = router;
