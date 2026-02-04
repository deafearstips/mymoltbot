const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Reminder = require('../models/Reminder');
const Task = require('../models/Task');
const { body, validationResult } = require('express-validator');

// @route   GET api/reminders
// @desc    Get all reminders for logged in user
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    // Find reminders for tasks owned by the user
    const reminders = await Reminder.find({ 'user': req.user.id })
      .populate('task', ['title', 'description'])
      .sort({ reminderTime: 1 });
      
    res.json(reminders);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   POST api/reminders
// @desc    Create a new reminder
// @access  Private
router.post('/', [
  auth,
  [
    body('taskId').not().isEmpty().withMessage('Task ID is required'),
    body('reminderTime').isISO8601().withMessage('Valid reminder time is required'),
    body('repeatInterval').isIn(['NONE', 'DAILY', 'WEEKLY', 'MONTHLY']).withMessage('Invalid repeat interval')
  ]
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { taskId, reminderTime, repeatInterval, notificationMethod } = req.body;

  try {
    // Verify task belongs to user
    const task = await Task.findOne({ _id: taskId, user: req.user.id });
    if (!task) {
      return res.status(404).json({ msg: 'Task not found or not authorized' });
    }

    const newReminder = new Reminder({
      task: taskId,
      user: req.user.id,
      reminderTime: new Date(reminderTime),
      repeatInterval: repeatInterval || 'NONE',
      notificationMethod: notificationMethod || 'PUSH'
    });

    const reminder = await newReminder.save();
    res.json(reminder);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   PUT api/reminders/:id
// @desc    Update a reminder
// @access  Private
router.put('/:id', auth, async (req, res) => {
  const { reminderTime, repeatInterval, notificationMethod, isActive } = req.body;

  try {
    let reminder = await Reminder.findById(req.params.id);

    if (!reminder) {
      return res.status(404).json({ msg: 'Reminder not found' });
    }

    // Make sure user owns reminder
    if (reminder.user.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    const updatedFields = {};
    if (reminderTime) updatedFields.reminderTime = new Date(reminderTime);
    if (repeatInterval) updatedFields.repeatInterval = repeatInterval;
    if (notificationMethod) updatedFields.notificationMethod = notificationMethod;
    if (isActive !== undefined) updatedFields.isActive = isActive;

    updatedFields.updatedAt = Date.now();

    reminder = await Reminder.findByIdAndUpdate(
      req.params.id,
      { $set: updatedFields },
      { new: true }
    );

    res.json(reminder);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   DELETE api/reminders/:id
// @desc    Delete a reminder
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    let reminder = await Reminder.findById(req.params.id);

    if (!reminder) {
      return res.status(404).json({ msg: 'Reminder not found' });
    }

    // Make sure user owns reminder
    if (reminder.user.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    await Reminder.findByIdAndRemove(req.params.id);
    res.json({ msg: 'Reminder removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;