const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const auth = require('../middleware/auth');
const validate = require('../middleware/validation');
const subscriptionController = require('../controllers/subscriptionController');

router.get('/plans', subscriptionController.getPlans);

router.post('/purchase',
  auth,
  [ body('planId').isString().notEmpty() ],
  validate,
  subscriptionController.purchase
);

module.exports = router;


