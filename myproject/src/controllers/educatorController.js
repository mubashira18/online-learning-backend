const User = require('../models/user');
const Course = require('../models/course');

exports.listEducators = async (req, res, next) => {
  try {
    const { subject, exam, rating } = req.query;
    const filter = { role: 'educator' };
    if (rating) filter.rating = { $gte: Number(rating) };
    if (subject) filter.subjects = subject; // subjects stored on course, aggregate below
    let query = User.find(filter).select('name experience_years is_verified');
    const educators = await query.limit(50).exec();
    res.json({ success: true, educators });
  } catch (err) { next(err); }
}

exports.getEducator = async (req, res, next) => {
  try {
    const educator = await User.findById(req.params.id).select('-password_hash').exec();
    if (!educator || educator.role !== 'educator') return res.status(404).json({ success: false, message: 'Educator not found' });
    const courses = await Course.find({ educator: educator._id, is_active: true }).select('title rating enrolled_students').exec();
    res.json({ success: true, educator, courses });
  } catch (err) { next(err); }
}


