const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  role: { type: String, enum: ['learner', 'educator'], default: 'learner' },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password_hash: { type: String, required: true },
  mobile: { type: String },
  target_exam: { type: String },
  preferred_language: { type: String },
  bio: { type: String },
  qualification: { type: String },
  experience_years: { type: Number, default: 0 },
  is_verified: { type: Boolean, default: false },
}, { timestamps: true });

userSchema.statics.findByEmail = function(email) {
  return this.findOne({ email }).exec();
};

userSchema.statics.createUser = async function(payload) {
  const hashed = await bcrypt.hash(payload.password, 10);
  const user = new this({
    role: payload.role || 'learner',
    name: payload.name,
    email: payload.email,
    password_hash: hashed,
    mobile: payload.mobile || null,
    target_exam: payload.targetExam || null,
    preferred_language: payload.preferredLanguage || null,
    bio: payload.bio || null,
    qualification: payload.qualification || null,
    experience_years: payload.experience || payload.experience_years || 0,
    is_verified: payload.role === 'educator' ? false : false,
  });
  const saved = await user.save();
  return saved._id;
};

module.exports = mongoose.model('User', userSchema);

