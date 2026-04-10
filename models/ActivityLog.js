// File renamed from ActvityLog.js to ActivityLog.js to fix MODULE_NOT_FOUND error
const mongoose = require('mongoose');

const activityLogSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId, // Connects this log to a specific User
    ref: 'User',
    required: [true, 'User reference is required']
  },
  activityName: {
    type: String,
    required: [true, 'Please add an activity name'],
    trim: true
  },
  category: {
    type: String,
    required: [true, 'Please select a category'],
    enum: {
      values: ['food', 'transport', 'energy'],
      message: '{VALUE} is not a valid category'
    }
  },
  co2Value: {
    type: Number,
    required: [true, 'Please add the CO2 value emitted (in kg)'],
    min: [0, 'CO2 value cannot be negative']
  },
  date: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

module.exports = mongoose.model('ActivityLog', activityLogSchema);