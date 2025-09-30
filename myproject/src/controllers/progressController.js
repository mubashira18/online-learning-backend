const Enrollment = require('../models/enrollment');
const Lesson = require('../models/lesson');
const { LiveClass } = require('../models/liveClass');
const { TestAttempt } = require('../models/test');

exports.dashboard = async (req, res, next) => {
  try {
    const enrollments = await Enrollment.find({ user: req.user.id }).exec();
    const coursesEnrolled = enrollments.length;
    const coursesCompleted = enrollments.filter(e => (e.progress_percent||0) >= 100).length;
    const upcomingClasses = await LiveClass.countDocuments({ scheduled_at: { $gte: new Date() } });
    const pendingTests = 0;
    const totalWatchTime = enrollments.reduce((a,e)=>a + (e.lesson_progress||[]).reduce((x,l)=>x+(l.watched_seconds||0),0),0);
    res.json({ success: true, dashboard: {
      streakDays: 0,
      totalWatchTime,
      coursesEnrolled,
      coursesCompleted,
      upcomingClasses,
      pendingTests,
      weeklyProgress: { watchTime: [0,0,0,0,0,0,0], lessonsCompleted: [0,0,0,0,0,0,0] }
    }});
  } catch (err) { next(err); }
}

exports.courseProgress = async (req, res, next) => {
  try {
    const { courseId } = req.params;
    const e = await Enrollment.findOne({ user: req.user.id, course: courseId }).exec();
    if (!e) return res.status(404).json({ success: false, message: 'Not enrolled' });
    const lessonsCount = await Lesson.countDocuments({ course: courseId });
    const completedLessons = (e.lesson_progress||[]).filter(lp => lp.completed).length;
    const overall = lessonsCount ? Math.round((completedLessons/lessonsCount)*100) : 0;
    res.json({ success: true, progress: {
      courseId,
      enrolledOn: e.purchase_date,
      validity: e.expiry_date,
      overallProgress: overall,
      chapters: [],
      testsAttempted: await TestAttempt.countDocuments({ user: req.user.id }),
      avgTestScore: null,
      certificateEligible: overall >= 80
    }});
  } catch (err) { next(err); }
}


