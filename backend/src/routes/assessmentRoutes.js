const express = require('express');
const { getAssessments, getAssessmentById, submitAssessment } = require('../controllers/assessmentController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.get('/', getAssessments);
router.get('/:id', protect, getAssessmentById);
router.post('/:id/submit', protect, submitAssessment);

module.exports = router;
