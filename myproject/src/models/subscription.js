const mongoose = require('mongoose');

const subscriptionPlanSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  duration_days: { type: Number, required: true },
  features: [{ type: String }],
  tier: { type: String, enum: ['Plus', 'Iconic'], required: true },
  is_active: { type: Boolean, default: true },
}, { timestamps: true });

const userSubscriptionSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true, required: true },
  plan: { type: mongoose.Schema.Types.ObjectId, ref: 'SubscriptionPlan', required: true },
  start_date: { type: Date, default: Date.now },
  end_date: { type: Date, required: true },
  payment_reference: { type: String },
  status: { type: String, enum: ['active', 'expired', 'cancelled'], default: 'active' },
}, { timestamps: true });

module.exports = {
  SubscriptionPlan: mongoose.model('SubscriptionPlan', subscriptionPlanSchema),
  UserSubscription: mongoose.model('UserSubscription', userSubscriptionSchema),
};


