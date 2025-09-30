const Course = require('../models/course');
const Lesson = require('../models/lesson');
const Enrollment = require('../models/enrollment');

exports.listCourses = async (req, res, next) => {
  try {
    const { exam, subject, language, type, educator, sort } = req.query;
    const filter = { is_active: true };
    if (exam) filter.target_exam = exam;
    if (subject) filter.subjects = subject;
    if (language) filter.language = language;
    if (type) filter.type = type;
    if (educator) filter.educator = educator;
    let query = Course.find(filter).populate('educator', 'name rating is_verified');
    if (sort === 'popular') query = query.sort({ enrolled_students: -1 });
    if (sort === 'price') query = query.sort({ discounted_price: 1 });
    if (sort === 'rating') query = query.sort({ rating: -1 });
    const courses = await query.limit(50).exec();
    res.json({ success: true, courses });
  } catch (err) { next(err); }
}

exports.getCourse = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id).populate('educator', 'name qualification experience_years rating').exec();
    if (!course) return res.status(404).json({ success: false, message: 'Course not found' });
    const lessons = await Lesson.find({ course: course._id }).sort({ order: 1 }).exec();
    res.json({ success: true, course, lessons });
  } catch (err) { next(err); }
}

exports.enroll = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const courseId = req.params.id;
    const existing = await Enrollment.findOne({ user: userId, course: courseId }).exec();
    if (existing) return res.status(409).json({ success: false, message: 'Already enrolled' });
    const course = await Course.findById(courseId).exec();
    if (!course) return res.status(404).json({ success: false, message: 'Course not found' });
    const expiry = new Date();
    expiry.setDate(expiry.getDate() + (course.validity_days || 180));
    const enrollment = await Enrollment.create({ user: userId, course: courseId, expiry_date: expiry });
    await Course.updateOne({ _id: courseId }, { $inc: { enrolled_students: 1 } });
    res.status(201).json({ success: true, enrollmentId: enrollment._id });
  } catch (err) { next(err); }
}


