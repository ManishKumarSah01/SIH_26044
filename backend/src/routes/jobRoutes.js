const express = require('express');
const { getJobs, getJobById, createJob } = require('../controllers/jobController');
const { protect, optionalProtect, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/', optionalProtect, getJobs);
router.get('/:id', optionalProtect, getJobById);
router.post('/', protect, authorize('INDUSTRY', 'PLATFORM_ADMIN'), createJob);

module.exports = router;
