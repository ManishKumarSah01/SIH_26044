const mongoose = require('mongoose');

const facultyProfileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    institutionName: { type: String, required: true },
    department: { type: String, required: true },
    designation: { type: String, default: 'Assistant Professor' },
    specializations: [{ type: String }],
    verifiedStudentsCount: { type: Number, default: 0 },
    mentorshipSlots: { type: Number, default: 10 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('FacultyProfile', facultyProfileSchema);
