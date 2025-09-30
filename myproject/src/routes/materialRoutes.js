const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const materialController = require('../controllers/materialController');

router.get('/course/:courseId', auth, materialController.getCourseMaterials);
router.post('/:id/download', auth, materialController.trackDownload);

module.exports = router;


