const express = require('express');
const router = express.Router();
const educatorController = require('../controllers/educatorController');

router.get('/', educatorController.listEducators);
router.get('/:id', educatorController.getEducator);

module.exports = router;


