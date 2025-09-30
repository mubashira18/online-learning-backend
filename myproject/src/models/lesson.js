const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema({
  type: { type: String, enum: ['pdf', 'link', 'image', 'doc'], required: true },
  title: { type: String, required: true },
  url: { type: String, required: true },
}, { _id: false });

const lessonSchema = new mongoose.Schema({
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', index: true, required: true },
  title: { type: String, required: true },
  description: { type: String },
  video_url: { type: String },
  duration_seconds: { type: Number, default: 0 },
  order: { type: Number, index: true },
  is_free: { type: Boolean, default: false },
  resources: [resourceSchema],
}, { timestamps: true });

module.exports = mongoose.model('Lesson', lessonSchema);


