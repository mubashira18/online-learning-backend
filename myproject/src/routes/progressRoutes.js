const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const progressController = require('../controllers/progressController');

router.get('/dashboard', auth, progressController.dashboard);
router.get('/course/:courseId', auth, progressController.courseProgress);

module.exports = router;


