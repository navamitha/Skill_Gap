const express = require('express');
const router = express.Router();
const { runAnalysis, getAllRoles, getRoleDetails } = require('../controllers/analysisController');
const { protect } = require('../middleware/auth');

router.get('/', protect, runAnalysis);
router.get('/roles', protect, getAllRoles);
router.get('/roles/:title', protect, getRoleDetails);

module.exports = router;
