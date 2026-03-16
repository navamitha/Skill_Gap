const User = require('../models/User');
const IndustryRole = require('../models/IndustryRole');

// Helper: normalize skill string for comparison
const normalize = (s) => s.trim().toLowerCase();

// @desc   Run skill gap analysis for logged-in user against their career goal
// @route  GET /api/analysis
// @access Private
const runAnalysis = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });

    const roleName = req.query.role || user.careerGoal;
    if (!roleName) {
      return res.status(400).json({ message: 'No career goal set. Please update your profile.' });
    }

    // Case-insensitive search for the industry role
    const role = await IndustryRole.findOne({
      title: { $regex: new RegExp(`^${roleName}$`, 'i') }
    });

    if (!role) {
      return res.status(404).json({ message: `No industry role found for: ${roleName}` });
    }

    const userTech = user.skills.technical.map(normalize);
    const userNonTech = user.skills.nonTechnical.map(normalize);
    const userTools = user.skills.toolsAndLanguages.map(normalize);

    const reqTech = role.requiredSkills.technical.map(normalize);
    const reqNonTech = role.requiredSkills.nonTechnical.map(normalize);
    const reqTools = role.requiredSkills.toolsAndLanguages.map(normalize);

    // Skills the student HAS from required list
    const matchedTech = reqTech.filter((s) => userTech.includes(s));
    const matchedNonTech = reqNonTech.filter((s) => userNonTech.includes(s));
    const matchedTools = reqTools.filter((s) => userTools.includes(s));

    // Skills the student is MISSING
    const missingTech = reqTech.filter((s) => !userTech.includes(s));
    const missingNonTech = reqNonTech.filter((s) => !userNonTech.includes(s));
    const missingTools = reqTools.filter((s) => !userTools.includes(s));

    // Extra skills the student has beyond requirements
    const extraTech = userTech.filter((s) => !reqTech.includes(s));
    const extraTools = userTools.filter((s) => !reqTools.includes(s));

    // Calculate overall match percentage
    const totalRequired = reqTech.length + reqNonTech.length + reqTools.length;
    const totalMatched = matchedTech.length + matchedNonTech.length + matchedTools.length;
    const matchPercentage =
      totalRequired === 0 ? 100 : Math.round((totalMatched / totalRequired) * 100);

    // Readiness label
    let readinessLevel = 'Beginner';
    if (matchPercentage >= 80) readinessLevel = 'Job Ready';
    else if (matchPercentage >= 50) readinessLevel = 'Intermediate';
    else if (matchPercentage >= 25) readinessLevel = 'Developing';

    // Priority skills (missing technical ones listed first)
    const prioritySkills = [...missingTech, ...missingTools, ...missingNonTech].slice(0, 8);

    res.json({
      role: role.title,
      description: role.description,
      demandLevel: role.demandLevel,
      averageSalary: role.averageSalary,
      hiringIndustries: role.hiringIndustries,
      matchPercentage,
      readinessLevel,
      matched: { technical: matchedTech, nonTechnical: matchedNonTech, toolsAndLanguages: matchedTools },
      missing: { technical: missingTech, nonTechnical: missingNonTech, toolsAndLanguages: missingTools },
      extra: { technical: extraTech, toolsAndLanguages: extraTools },
      prioritySkills,
      chartData: [
        {
          category: 'Technical Skills',
          student: userTech.length,
          required: reqTech.length,
          matched: matchedTech.length
        },
        {
          category: 'Soft Skills',
          student: userNonTech.length,
          required: reqNonTech.length,
          matched: matchedNonTech.length
        },
        {
          category: 'Tools & Languages',
          student: userTools.length,
          required: reqTools.length,
          matched: matchedTools.length
        }
      ]
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc   Get all available industry roles
// @route  GET /api/analysis/roles
// @access Private
const getAllRoles = async (req, res) => {
  try {
    const roles = await IndustryRole.find({}, 'title description demandLevel averageSalary');
    res.json(roles);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc   Get required skills for a specific role
// @route  GET /api/analysis/roles/:title
// @access Private
const getRoleDetails = async (req, res) => {
  try {
    const role = await IndustryRole.findOne({
      title: { $regex: new RegExp(`^${req.params.title}$`, 'i') }
    });
    if (!role) return res.status(404).json({ message: 'Role not found' });
    res.json(role);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { runAnalysis, getAllRoles, getRoleDetails };
