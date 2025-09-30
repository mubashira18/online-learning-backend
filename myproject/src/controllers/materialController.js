const { Material, MaterialDownload } = require('../models/material');
const Enrollment = require('../models/enrollment');

exports.getCourseMaterials = async (req, res, next) => {
  try {
    const { courseId } = req.params;
    const materials = await Material.find({ course: courseId }).exec();
    res.json({ success: true, materials: materials.map(m => ({ id: m._id, title: m.title, type: m.type, chapter: m.chapter, size: m.size_text, downloadUrl: m.download_url })) });
  } catch (err) { next(err); }
}

exports.trackDownload = async (req, res, next) => {
  try {
    const { id } = req.params;
    const m = await Material.findById(id).exec();
    if (!m) return res.status(404).json({ success: false, message: 'Material not found' });
    if (m.requires_enrollment) {
      const en = await Enrollment.findOne({ user: req.user.id, course: m.course }).exec();
      if (!en) return res.status(403).json({ success: false, message: 'Not enrolled' });
    }
    await MaterialDownload.create({ user: req.user.id, material: m._id });
    res.json({ success: true });
  } catch (err) { next(err); }
}


