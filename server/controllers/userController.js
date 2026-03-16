const User = require('../models/User');

// @desc   Get full user profile
// @route  GET /api/users/profile
// @access Private
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc   Update personal & academic profile
// @route  PUT /api/users/profile
// @access Private
const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    const { name, academicDetails, careerGoal, careerInterests } = req.body;
    if (name) user.name = name;
    if (academicDetails) user.academicDetails = { ...user.academicDetails, ...academicDetails };
    if (careerGoal !== undefined) user.careerGoal = careerGoal;
    if (careerInterests) user.careerInterests = careerInterests;
    const updated = await user.save();
    res.json({ message: 'Profile updated', user: updated });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc   Update student skills (technical, nonTechnical, toolsAndLanguages)
// @route  PUT /api/users/skills
// @access Private
const updateSkills = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    const { technical, nonTechnical, toolsAndLanguages } = req.body;
    if (technical) user.skills.technical = technical;
    if (nonTechnical) user.skills.nonTechnical = nonTechnical;
    if (toolsAndLanguages) user.skills.toolsAndLanguages = toolsAndLanguages;
    const updated = await user.save();
    res.json({ message: 'Skills updated', skills: updated.skills });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc   Add or update certifications
// @route  PUT /api/users/certifications
// @access Private
const updateCertifications = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    user.certifications = req.body.certifications;
    await user.save();
    res.json({ message: 'Certifications updated', certifications: user.certifications });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc   Add or update projects
// @route  PUT /api/users/projects
// @access Private
const updateProjects = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    user.projects = req.body.projects;
    await user.save();
    res.json({ message: 'Projects updated', projects: user.projects });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getProfile, updateProfile, updateSkills, updateCertifications, updateProjects };
