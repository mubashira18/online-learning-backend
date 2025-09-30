const { UserSubscription } = require('../models/subscription');

module.exports = async function(req, res, next) {
  try {
    const userId = req.user && req.user.id;
    if (!userId) return res.status(401).json({ success: false, message: 'Unauthorized' });
    const now = new Date();
    const sub = await UserSubscription.findOne({ user: userId, status: 'active', end_date: { $gte: now } }).exec();
    if (!sub) return res.status(403).json({ success: false, message: 'Active subscription required' });
    req.subscription = sub;
    next();
  } catch (err) {
    next(err);
  }
}


