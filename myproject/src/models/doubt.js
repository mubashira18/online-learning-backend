const mongoose = require('mongoose');

const doubtSchema = new mongoose.Schema({
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', index: true },
  lesson: { type: mongoose.Schema.Types.ObjectId, ref: 'Lesson', index: true },
  asked_by: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  question: { type: String, required: true },
  attachments: [{ type: String }],
  status: { type: String, enum: ['open','answered','closed'], default: 'open' },
  answer: { type: String, default: null },
  answered_by: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
}, { timestamps: true });

module.exports = mongoose.model('Doubt', doubtSchema);


