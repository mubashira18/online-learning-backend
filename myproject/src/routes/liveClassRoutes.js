const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const auth = require('../middleware/auth');
const role = require('../middleware/role');
const validate = require('../middleware/validation');
const liveClassController = require('../controllers/liveClassController');

router.get('/schedule', liveClassController.getSchedule);
router.post('/schedule', auth, role('educator'), [
  body('title').notEmpty(),
  body('scheduledAt').notEmpty(),
], validate, liveClassController.schedule);
router.post('/:id/join', auth, liveClassController.join);
router.post('/:id/questions', auth, [ body('question').notEmpty() ], validate, liveClassController.askQuestion);

module.exports = router;


