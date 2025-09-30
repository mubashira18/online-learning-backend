const mongoose = require('mongoose');

const materialSchema = new mongoose.Schema({
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', index: true, required: true },
  title: { type: String, required: true },
  type: { type: String, enum: ['pdf','notes','resource'], default: 'pdf' },
  chapter: { type: String },
  size_text: { type: String },
  download_url: { type: String },
  requires_enrollment: { type: Boolean, default: true },
}, { timestamps: true });

const materialDownloadSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
  material: { type: mongoose.Schema.Types.ObjectId, ref: 'Material', index: true },
  downloaded_at: { type: Date, default: Date.now },
}, { timestamps: true });

module.exports = {
  Material: mongoose.model('Material', materialSchema),
  MaterialDownload: mongoose.model('MaterialDownload', materialDownloadSchema),
};


