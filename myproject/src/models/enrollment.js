const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema({
  lesson: { type: mongoose.Schema.Types.ObjectId, ref: 'Lesson' },
  watched_seconds: { type: Number, default: 0 },
  total_seconds: { type: Number, default: 0 },
  completed: { type: Boolean, default: false },
  last_watched_at: { type: Date },
}, { _id: false });

const enrollmentSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true, required: true },
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', index: true, required: true },
  purchase_date: { type: Date, default: Date.now },
  expiry_date: { type: Date },
  progress_percent: { type: Number, default: 0 },
  lesson_progress: [progressSchema],
}, { timestamps: true });

enrollmentSchema.index({ user: 1, course: 1 }, { unique: true });

module.exports = mongoose.model('Enrollment', enrollmentSchema);


