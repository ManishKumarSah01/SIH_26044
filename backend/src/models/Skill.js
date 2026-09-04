const mongoose = require('mongoose');

const SKILL_CATEGORIES = [
  'TECHNICAL',
  'SOFT_SKILL',
  'DOMAIN',
  'TOOLS',
  'LANGUAGE',
  'FRAMEWORK',
  'DATABASE',
  'CLOUD',
  'DEVOPS',
];

const skillSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    aliases: [{ type: String, lowercase: true, trim: true }],
    category: { type: String, enum: SKILL_CATEGORIES, default: 'TECHNICAL' },
    description: { type: String, default: '' },
    difficulty: { type: String, enum: ['BEGINNER', 'INTERMEDIATE', 'ADVANCED'], default: 'INTERMEDIATE' },
    industryDemand: { type: Number, default: 80, min: 0, max: 100 },
    relatedSkills: [{ type: String }],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Skill', skillSchema);
module.exports.SKILL_CATEGORIES = SKILL_CATEGORIES;
