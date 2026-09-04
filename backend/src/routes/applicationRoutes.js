const express = require('express');
const { applyForJob, getApplications, updateStatus } = require('../controllers/applicationController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.post('/', authorize('STUDENT'), applyForJob);
router.get('/', getApplications);
router.put('/:id/status', authorize('INDUSTRY', 'FACULTY', 'PLATFORM_ADMIN'), updateStatus);

module.exports = router;
