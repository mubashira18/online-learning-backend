const { LiveClass, LiveQuestion } = require('../models/liveClass');
const Enrollment = require('../models/enrollment');

exports.schedule = async (req, res, next) => {
  try {
    const { courseId, title, scheduledAt, duration, maxStudents } = req.body;
    const lc = await LiveClass.create({
      title,
      educator: req.user.id,
      course: courseId || null,
      scheduled_at: new Date(scheduledAt),
      duration_minutes: duration || 60,
      max_students: maxStudents || 500,
    });
    res.status(201).json({ success: true, id: lc._id });
  } catch (err) { next(err); }
}

exports.getSchedule = async (req, res, next) => {
  try {
    const { courseId, date, upcoming } = req.query;
    const filter = {};
    if (courseId) filter.course = courseId;
    if (upcoming === 'true') filter.scheduled_at = { $gte: new Date() };
    if (date) {
      const d = new Date(date); const e = new Date(date); e.setDate(e.getDate()+1);
      filter.scheduled_at = { $gte: d, $lt: e };
    }
    const items = await LiveClass.find(filter).populate('educator','name').sort({ scheduled_at: 1 }).exec();
    res.json({ success: true, liveClasses: items });
  } catch (err) { next(err); }
}

exports.join = async (req, res, next) => {
  try {
    const lc = await LiveClass.findById(req.params.id).exec();
    if (!lc) return res.status(404).json({ success: false, message: 'Live class not found' });
    if (lc.course) {
      const enrolled = await Enrollment.findOne({ user: req.user.id, course: lc.course }).exec();
      if (!enrolled) return res.status(403).json({ success: false, message: 'Not enrolled to join' });
    }
    res.json({ success: true, liveClass: { joinUrl: 'live_class_url', token: 'access_token', chatEnabled: true, pollsEnabled: true } });
  } catch (err) { next(err); }
}

exports.askQuestion = async (req, res, next) => {
  try {
    const { question, timestamp } = req.body;
    const lc = await LiveClass.findById(req.params.id).exec();
    if (!lc) return res.status(404).json({ success: false, message: 'Live class not found' });
    const q = await LiveQuestion.create({ live_class: lc._id, user: req.user.id, question, timestamp_seconds: timestamp || 0 });
    res.status(201).json({ success: true, id: q._id });
  } catch (err) { next(err); }
}


