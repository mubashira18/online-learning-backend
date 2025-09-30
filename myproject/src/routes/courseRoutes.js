const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const courseController = require('../controllers/courseController');

router.get('/', courseController.listCourses);
router.get('/:id', courseController.getCourse);
router.post('/:id/enroll', auth, courseController.enroll);

module.exports = router;


