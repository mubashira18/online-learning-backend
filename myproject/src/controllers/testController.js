const { Test, TestAttempt } = require('../models/test');

exports.listTests = async (req, res, next) => {
  try {
    const { courseId, type, subject } = req.query;
    const filter = {};
    if (courseId) filter.course = courseId;
    if (type) filter.type = type;
    if (subject) filter['questions.subject'] = subject;
    const tests = await Test.find(filter).select('title type duration_minutes questions difficulty').exec();
    const mapped = tests.map(t => ({
      id: t._id,
      title: t.title,
      type: t.type,
      questions: t.questions.length,
      duration: t.duration_minutes,
      maxMarks: t.questions.reduce((a,q)=>a+(q.marks||1),0),
      difficulty: t.difficulty,
    }));
    res.json({ success: true, tests: mapped });
  } catch (err) { next(err); }
}

exports.startTest = async (req, res, next) => {
  try {
    const test = await Test.findById(req.params.id).exec();
    if (!test) return res.status(404).json({ success: false, message: 'Test not found' });
    const now = new Date();
    const end = new Date(now.getTime() + test.duration_minutes * 60000);
    const attempt = await TestAttempt.create({ user: req.user.id, test: test._id, started_at: now });
    res.json({ success: true, testSession: {
      sessionId: String(attempt._id),
      startTime: now.toISOString(),
      endTime: end.toISOString(),
      questions: test.questions.map(q => ({ id: String(q._id), question: q.question, options: q.options, marks: q.marks, negativeMarks: q.negative_marks }))
    }});
  } catch (err) { next(err); }
}

exports.submitTest = async (req, res, next) => {
  try {
    const { answers, timeSpent } = req.body;
    const attempt = await TestAttempt.findById(req.params.sessionId).populate('test').exec();
    if (!attempt) return res.status(404).json({ success: false, message: 'Session not found' });
    let score = 0; let correct = 0; let incorrect = 0; let unattempted = 0;
    const qMap = new Map(attempt.test.questions.map(q => [String(q._id), q]));
    for (const q of attempt.test.questions) {
      const found = answers.find(a => String(a.questionId) === String(q._id));
      if (!found) { unattempted++; continue; }
      if (found.selectedOption === q.correct_index) { score += (q.marks||1); correct++; }
      else { score -= (q.negative_marks||0); incorrect++; }
    }
    attempt.answers = answers;
    attempt.time_spent_seconds = timeSpent || 0;
    attempt.score = score;
    attempt.submitted_at = new Date();
    await attempt.save();
    const maxScore = attempt.test.questions.reduce((a,q)=>a+(q.marks||1),0);
    res.json({ success: true, result: {
      score,
      maxScore,
      rank: null,
      percentile: null,
      correct,
      incorrect,
      unattempted,
      analysis: {}
    }});
  } catch (err) { next(err); }
}


