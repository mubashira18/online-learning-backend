const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const auth = require('../middleware/auth');
const validate = require('../middleware/validation');
const lessonController = require('../controllers/lessonController');

router.get('/:id', auth, lessonController.getLesson);

router.post('/:id/progress',
  auth,
  [
    body('watchedDuration').isInt({ min: 0 }),
    body('totalDuration').isInt({ min: 0 }),
  ],
  validate,
  lessonController.updateProgress
);

module.exports = router;


