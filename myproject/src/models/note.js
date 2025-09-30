const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
  lesson: { type: mongoose.Schema.Types.ObjectId, ref: 'Lesson', index: true },
  timestamp_seconds: { type: Number, default: 0 },
  note: { type: String, required: true },
}, { timestamps: true });

module.exports = mongoose.model('Note', noteSchema);


