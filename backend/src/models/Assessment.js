const mongoose = require('mongoose');

const assessmentSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    skillName: { type: String, required: true },
    category: { type: String, default: 'TECHNICAL' },
    description: { type: String, default: '' },
    difficulty: { type: String, enum: ['BEGINNER', 'INTERMEDIATE', 'ADVANCED'], default: 'INTERMEDIATE' },
    timeLimitMinutes: { type: Number, default: 15 },
    passScore: { type: Number, default: 70 },
    questions: [
      {
        questionText: { type: String, required: true },
        options: [{ type: String, required: true }],
        correctOptionIndex: { type: Number, required: true },
        explanation: { type: String, default: '' },
        type: { type: String, enum: ['MCQ', 'CODING', 'SCENARIO'], default: 'MCQ' },
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Assessment', assessmentSchema);
