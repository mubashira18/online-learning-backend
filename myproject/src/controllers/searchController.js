const Course = require('../models/course');
const Lesson = require('../models/lesson');
const User = require('../models/user');

exports.globalSearch = async (req, res, next) => {
  try {
    const { q, type } = req.query;
    const regex = q ? new RegExp(q, 'i') : null;
    const results = {};
    if (!type || type === 'course') {
      results.courses = await Course.find(regex ? { title: regex } : {}).limit(10).exec();
    }
    if (!type || type === 'educator') {
      results.educators = await User.find(regex ? { role: 'educator', name: regex } : { role: 'educator' }).limit(10).exec();
    }
    if (!type || type === 'lesson') {
      results.lessons = await Lesson.find(regex ? { title: regex } : {}).limit(10).exec();
    }
    res.json({ success: true, results });
  } catch (err) { next(err); }
}


