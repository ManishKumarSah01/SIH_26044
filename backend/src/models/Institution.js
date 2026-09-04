const mongoose = require('mongoose');

const institutionSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    code: { type: String, required: true, unique: true },
    type: { type: String, enum: ['UNIVERSITY', 'ENGINEERING_COLLEGE', 'POLYTECHNIC', 'AUTONOMOUS'], default: 'ENGINEERING_COLLEGE' },
    location: { type: String, default: 'Varanasi, Uttar Pradesh' },
    website: { type: String, default: 'https://iitbhu.ac.in' },
    departments: [{ type: String }],
    adminUserId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    totalStudents: { type: Number, default: 0 },
    placementRate: { type: Number, default: 78.5 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Institution', institutionSchema);
