const { SubscriptionPlan, UserSubscription } = require('../models/subscription');

exports.getPlans = async (req, res, next) => {
  try {
    const plans = await SubscriptionPlan.find({ is_active: true }).exec();
    res.json({ success: true, plans });
  } catch (err) { next(err); }
}

exports.purchase = async (req, res, next) => {
  try {
    const { planId } = req.body;
    const plan = await SubscriptionPlan.findById(planId).exec();
    if (!plan) return res.status(404).json({ success: false, message: 'Plan not found' });
    const start = new Date();
    const end = new Date(start.getTime() + plan.duration_days * 24 * 60 * 60 * 1000);
    const sub = await UserSubscription.create({ user: req.user.id, plan: plan._id, start_date: start, end_date: end, status: 'active' });
    res.status(201).json({ success: true, subscriptionId: sub._id });
  } catch (err) { next(err); }
}


