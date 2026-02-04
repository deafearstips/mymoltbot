const mongoose = require('mongoose');

const reminderSchema = new mongoose.Schema({
  task: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Task',
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  reminderTime: {
    type: Date,
    required: true
  },
  repeatInterval: {
    type: String,
    enum: ['NONE', 'DAILY', 'WEEKLY', 'MONTHLY'],
    default: 'NONE'
  },
  notificationMethod: {
    type: String,
    enum: ['PUSH', 'EMAIL', 'SMS'],
    default: 'PUSH'
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Index for efficient querying of upcoming reminders
reminderSchema.index({ reminderTime: 1, isActive: 1 });

module.exports = mongoose.model('Reminder', reminderSchema);