const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const auth = require('../middleware/auth');
const role = require('../middleware/role');
const validate = require('../middleware/validation');
const doubtController = require('../controllers/doubtController');

router.post('/', auth, [ body('question').notEmpty() ], validate, doubtController.createDoubt);
router.get('/my', auth, doubtController.myDoubts);
router.post('/:id/answer', auth, role('educator'), [ body('answer').notEmpty() ], validate, doubtController.answerDoubt);

module.exports = router;


