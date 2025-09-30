const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  educator: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  target_exam: { type: String, index: true },
  duration_text: { type: String },
  validity_days: { type: Number, default: 180 },
  language: { type: String, default: 'English' },
  type: { type: String, enum: ['recorded', 'live'], default: 'recorded' },
  price: { type: Number, default: 0 },
  discounted_price: { type: Number, default: 0 },
  rating: { type: Number, default: 0 },
  enrolled_students: { type: Number, default: 0 },
  thumbnail: { type: String },
  highlights: [{ type: String }],
  subjects: [{ type: String, index: true }],
  is_active: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Course', courseSchema);


