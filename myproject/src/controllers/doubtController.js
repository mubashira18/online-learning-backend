const Doubt = require('../models/doubt');
const Enrollment = require('../models/enrollment');

exports.createDoubt = async (req, res, next) => {
  try {
    const { courseId, lessonId, question, attachments } = req.body;
    if (courseId) {
      const en = await Enrollment.findOne({ user: req.user.id, course: courseId }).exec();
      if (!en) return res.status(403).json({ success: false, message: 'Not enrolled' });
    }
    const d = await Doubt.create({ course: courseId || null, lesson: lessonId || null, asked_by: req.user.id, question, attachments: attachments || [] });
    res.status(201).json({ success: true, id: d._id });
  } catch (err) { next(err); }
}

exports.myDoubts = async (req, res, next) => {
  try {
    const items = await Doubt.find({ asked_by: req.user.id }).sort({ createdAt: -1 }).exec();
    res.json({ success: true, doubts: items });
  } catch (err) { next(err); }
}

exports.answerDoubt = async (req, res, next) => {
  try {
    const d = await Doubt.findById(req.params.id).exec();
    if (!d) return res.status(404).json({ success: false, message: 'Doubt not found' });
    d.answer = req.body.answer;
    d.answered_by = req.user.id;
    d.status = 'answered';
    await d.save();
    res.json({ success: true });
  } catch (err) { next(err); }
}


