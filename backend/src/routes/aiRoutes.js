const express = require('express');
const { analyzeResume, getSkillGapAI, generateRoadmapAI } = require('../controllers/aiController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.post('/resume-analysis', analyzeResume);
router.post('/skill-gap', getSkillGapAI);
router.post('/career-roadmap', generateRoadmapAI);

module.exports = router;
