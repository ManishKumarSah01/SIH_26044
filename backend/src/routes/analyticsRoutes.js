const express = require('express');
const { getInstitutionAnalytics } = require('../controllers/analyticsController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.get('/institution', getInstitutionAnalytics);

module.exports = router;
