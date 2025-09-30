const mongoose = require('mongoose');

const liveClassSchema = new mongoose.Schema({
  title: { type: String, required: true },
  educator: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', index: true },
  scheduled_at: { type: Date, required: true, index: true },
  duration_minutes: { type: Number, default: 60 },
  max_students: { type: Number, default: 500 },
  enrolled: { type: Number, default: 0 },
  status: { type: String, enum: ['scheduled','live','completed','cancelled'], default: 'scheduled', index: true },
  recording_url: { type: String, default: null },
}, { timestamps: true });

const liveQuestionSchema = new mongoose.Schema({
  live_class: { type: mongoose.Schema.Types.ObjectId, ref: 'LiveClass', index: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  question: { type: String, required: true },
  timestamp_seconds: { type: Number, default: 0 },
  answer: { type: String, default: null },
  answered_by: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
}, { timestamps: true });

module.exports = {
  LiveClass: mongoose.model('LiveClass', liveClassSchema),
  LiveQuestion: mongoose.model('LiveQuestion', liveQuestionSchema),
};


