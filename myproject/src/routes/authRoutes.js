const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const authController = require('../controllers/authController');

router.post('/register/learner',
  [
    body('name').notEmpty(),
    body('email').isEmail(),
    body('password').isLength({ min: 6 }),
  ],
  authController.registerLearner
);

router.post('/register/educator',
  [
    body('name').notEmpty(),
    body('email').isEmail(),
    body('password').isLength({ min: 6 }),
  ],
  authController.registerEducator
);

router.post('/login',
  [
    body('email').isEmail(),
    body('password').notEmpty(),
    body('role').notEmpty(),
  ],
  authController.login
);

module.exports = router;
