const express = require('express');
const router = express.Router();
const { getProfile, updateProfile, updateSkills, updateCertifications, updateProjects } = require('../controllers/userController');
const { protect } = require('../middleware/auth');

router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfile);
router.put('/skills', protect, updateSkills);
router.put('/certifications', protect, updateCertifications);
router.put('/projects', protect, updateProjects);

module.exports = router;
