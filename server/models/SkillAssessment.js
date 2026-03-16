const mongoose = require('mongoose');

const answerSchema = new mongoose.Schema({
  questionId: { type: Number, required: true },
  selected: { type: String },
  correct: { type: Boolean }
});

const skillAssessmentSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    skillTested: { type: String, required: true },
    questions: [
      {
        id: Number,
        questionText: String,
        options: [String],
        correctAnswer: String
      }
    ],
    answers: [answerSchema],
    score: { type: Number, default: 0 },           // percentage
    totalQuestions: { type: Number, default: 0 },
    correctAnswers: { type: Number, default: 0 },
    passed: { type: Boolean, default: false },      // pass if score >= 60
    takenAt: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

module.exports = mongoose.model('SkillAssessment', skillAssessmentSchema);
