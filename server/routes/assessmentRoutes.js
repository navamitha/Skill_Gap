const express = require('express');
const router = express.Router();
const { getQuiz, submitQuiz, getHistory, getAvailableSkills } = require('../controllers/assessmentController');
const { protect } = require('../middleware/auth');

router.get('/available', protect, getAvailableSkills);
router.get('/quiz/:skill', protect, getQuiz);
router.post('/submit', protect, submitQuiz);
router.get('/history', protect, getHistory);

module.exports = router;
