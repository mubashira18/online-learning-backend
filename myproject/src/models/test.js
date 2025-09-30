const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  question: { type: String, required: true },
  options: [{ type: String, required: true }],
  correct_index: { type: Number, required: true },
  marks: { type: Number, default: 1 },
  negative_marks: { type: Number, default: 0 },
  subject: { type: String },
}, { _id: true });

const testSchema = new mongoose.Schema({
  title: { type: String, required: true },
  type: { type: String, enum: ['practice','mock','chapter'], default: 'practice' },
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', index: true },
  duration_minutes: { type: Number, default: 60 },
  max_marks: { type: Number, default: 0 },
  questions: [questionSchema],
  difficulty: { type: String, enum: ['easy','moderate','hard'], default: 'moderate' },
}, { timestamps: true });

const testAttemptSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
  test: { type: mongoose.Schema.Types.ObjectId, ref: 'Test', index: true },
  started_at: { type: Date, default: Date.now },
  submitted_at: { type: Date },
  answers: [{ questionId: String, selectedOption: Number }],
  score: { type: Number, default: 0 },
  time_spent_seconds: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = {
  Test: mongoose.model('Test', testSchema),
  TestAttempt: mongoose.model('TestAttempt', testAttemptSchema),
};


