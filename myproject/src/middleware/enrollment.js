const Enrollment = require('../models/enrollment');

module.exports = async function(req, res, next) {
  try {
    const userId = req.user && req.user.id;
    const courseId = req.params.courseId || req.params.id || req.body.courseId;
    if (!userId || !courseId) {
      return res.status(400).json({ success: false, message: 'Missing user or course id' });
    }
    const enrollment = await Enrollment.findOne({ user: userId, course: courseId }).exec();
    if (!enrollment) {
      return res.status(403).json({ success: false, message: 'Not enrolled in this course' });
    }
    req.enrollment = enrollment;
    next();
  } catch (err) {
    next(err);
  }
}


