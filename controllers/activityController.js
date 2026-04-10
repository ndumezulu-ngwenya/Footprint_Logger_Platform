const ActivityLog = require('../models/ActivityLog'); // Ensure this matches the renamed file

exports.addActivity = async (req, res, next) => {
  try {
    const activity = await ActivityLog.create({
      user: req.user.id,
      ...req.body
    });
    res.status(201).json(activity);
  } catch (error) {
    next(error); // Pass to global error handler in server.js
  }
};

exports.getUserActivities = async (req, res, next) => {
  try {
    const activities = await ActivityLog.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(activities);
  } catch (error) {
    next(error);
  }
};

exports.getCommunityAverage = async (req, res, next) => {
  try {
    const stats = await ActivityLog.aggregate([
      { $group: { _id: null, avgCO2: { $avg: '$co2Value' } } }
    ]);
    res.json(stats[0] || { avgCO2: 0 });
  } catch (error) {
    next(error);
  }
};