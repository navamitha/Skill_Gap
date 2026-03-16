const mongoose = require('mongoose');

const industryRoleSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, unique: true },
    description: { type: String, default: '' },
    requiredSkills: {
      technical: [{ type: String }],
      nonTechnical: [{ type: String }],
      toolsAndLanguages: [{ type: String }]
    },
    hiringIndustries: [{ type: String }],
    demandLevel: {
      type: String,
      enum: ['High', 'Medium', 'Low'],
      default: 'High'
    },
    averageSalary: { type: String, default: 'N/A' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('IndustryRole', industryRoleSchema);
