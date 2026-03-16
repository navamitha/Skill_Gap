const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const certificationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  issuer: { type: String },
  date: { type: Date }
});

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  techUsed: [String],
  link: { type: String }
});

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true, minlength: 6 },
    avatar: { type: String, default: '' },
    academicDetails: {
      degree: { type: String, default: '' },
      university: { type: String, default: '' },
      branch: { type: String, default: '' },
      graduationYear: { type: Number }
    },
    careerGoal: { type: String, default: '' },         // e.g. "Software Engineer"
    careerInterests: [{ type: String }],               // e.g. ["Web Dev", "AI/ML"]
    skills: {
      technical: [{ type: String }],                   // e.g. ["React", "Node.js"]
      nonTechnical: [{ type: String }],                // e.g. ["Communication"]
      toolsAndLanguages: [{ type: String }]            // e.g. ["Git", "Python"]
    },
    certifications: [certificationSchema],
    projects: [projectSchema]
  },
  { timestamps: true }
);

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Method to compare passwords
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
