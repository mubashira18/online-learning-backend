const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const testController = require('../controllers/testController');

router.get('/', testController.listTests);
router.post('/:id/start', auth, testController.startTest);
router.post('/:sessionId/submit', auth, testController.submitTest);

module.exports = router;


