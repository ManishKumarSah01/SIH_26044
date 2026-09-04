const express = require('express');
const { getProfile, updateProfile, addSkill, getReadiness } = require('../controllers/studentController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.get('/profile', getProfile);
router.put('/profile', updateProfile);
router.post('/skills', addSkill);
router.get('/readiness', getReadiness);

module.exports = router;
