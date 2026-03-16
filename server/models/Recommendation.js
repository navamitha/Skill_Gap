const mongoose = require('mongoose');

const recommendationSchema = new mongoose.Schema(
  {
    targetSkill: { type: String, required: true },
    type: {
      type: String,
      enum: ['Course', 'Tutorial', 'Certification', 'Project', 'Book'],
      required: true
    },
    title: { type: String, required: true },
    provider: { type: String, default: '' },
    link: { type: String, required: true },
    difficultyLevel: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced'],
      default: 'Beginner'
    },
    durationHours: { type: Number, default: 0 },
    isFree: { type: Boolean, default: true },
    tags: [{ type: String }]
  },
  { timestamps: true }
);

module.exports = mongoose.model('Recommendation', recommendationSchema);
