const Recommendation = require('../models/Recommendation');

// @desc   Get recommendations for a list of missing skills
// @route  GET /api/recommendations?skills=React,Python
// @access Private
const getRecommendations = async (req, res) => {
  try {
    const skillsQuery = req.query.skills;
    if (!skillsQuery) {
      return res.status(400).json({ message: 'Please provide skills as query param' });
    }
    const skills = skillsQuery.split(',').map((s) => s.trim());

    // Find recommendations matching any of the missing skills (case-insensitive)
    const recommendations = await Recommendation.find({
      targetSkill: { $in: skills.map((s) => new RegExp(`^${s}$`, 'i')) }
    }).sort({ difficultyLevel: 1 });

    // Group by targetSkill for clarity on frontend
    const grouped = {};
    recommendations.forEach((rec) => {
      const key = rec.targetSkill.toLowerCase();
      if (!grouped[key]) grouped[key] = [];
      grouped[key].push(rec);
    });

    res.json({ skills, recommendations, grouped });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc   Get all recommendations
// @route  GET /api/recommendations/all
// @access Private
const getAllRecommendations = async (req, res) => {
  try {
    const recs = await Recommendation.find({}).sort({ targetSkill: 1 });
    res.json(recs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getRecommendations, getAllRecommendations };
