const Lesson = require('../models/lesson');
const Enrollment = require('../models/enrollment');

exports.getLesson = async (req, res, next) => {
  try {
    const lesson = await Lesson.findById(req.params.id).populate('course').exec();
    if (!lesson) return res.status(404).json({ success: false, message: 'Lesson not found' });
    const enrollment = await Enrollment.findOne({ user: req.user.id, course: lesson.course._id }).exec();
    if (!enrollment && !lesson.is_free) return res.status(403).json({ success: false, message: 'Not enrolled' });
    const nextLesson = await Lesson.findOne({ course: lesson.course._id, order: { $gt: lesson.order } }).sort({ order: 1 }).exec();
    res.json({ success: true, lesson: {
      id: lesson._id,
      title: lesson.title,
      description: lesson.description,
      videoUrl: lesson.video_url,
      duration: lesson.duration_seconds,
      resources: lesson.resources,
      nextLesson: nextLesson ? { id: nextLesson._id, title: nextLesson.title } : null
    }});
  } catch (err) { next(err); }
}

exports.updateProgress = async (req, res, next) => {
  try {
    const { watchedDuration, totalDuration, completed } = req.body;
    const lessonId = req.params.id;
    const enrollment = await Enrollment.findOne({ user: req.user.id, 'lesson_progress.lesson': lessonId }).exec();
    if (!enrollment) {
      const en = await Enrollment.findOne({ user: req.user.id }).exec();
      if (!en) return res.status(403).json({ success: false, message: 'Not enrolled' });
      en.lesson_progress.push({ lesson: lessonId, watched_seconds: watchedDuration, total_seconds: totalDuration, completed: !!completed, last_watched_at: new Date() });
      await en.save();
      return res.json({ success: true });
    }
    await Enrollment.updateOne({ user: req.user.id, 'lesson_progress.lesson': lessonId }, {
      $set: {
        'lesson_progress.$.watched_seconds': watchedDuration,
        'lesson_progress.$.total_seconds': totalDuration,
        'lesson_progress.$.completed': !!completed,
        'lesson_progress.$.last_watched_at': new Date()
      }
    });
    res.json({ success: true });
  } catch (err) { next(err); }
}


