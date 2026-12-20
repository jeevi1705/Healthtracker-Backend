const mongoose = require('mongoose');
const HealthData = require('../models/HealthData');

const toNonNegativeNumber = (value) => {
  const num = Number(value);
  return Number.isFinite(num) && num >= 0 ? num : 0;
};

// @desc    Get all health data for user
// @route   GET /api/health
// @access  Private
const getHealthData = async (req, res) => {
  try {
    const healthData = await HealthData.find({ user: req.user.id }).sort({ date: -1 });
    return res.status(200).json(healthData);
  } catch (error) {
    console.error('Get health data error:', error.message);
    return res.status(500).json({ message: 'Failed to fetch health data' });
  }
};

// @desc    Add health data
// @route   POST /api/health
// @access  Private
const addHealthData = async (req, res) => {
  try {
    const {
      date,
      caloriesConsumed,
      stepsWalked,
      waterIntake,
      sleepHours,
      heartRate,
      pulseRate,
      runCount,
      meals,
      exercise,
    } = req.body;

    const healthData = await HealthData.create({
      user: req.user.id,
      date: date || Date.now(),
      caloriesConsumed: toNonNegativeNumber(caloriesConsumed),
      stepsWalked: toNonNegativeNumber(stepsWalked),
      waterIntake: toNonNegativeNumber(waterIntake),
      sleepHours: toNonNegativeNumber(sleepHours),
      heartRate: toNonNegativeNumber(heartRate),
      pulseRate: toNonNegativeNumber(pulseRate),
      runCount: toNonNegativeNumber(runCount),
      meals: Array.isArray(meals) ? meals : [],
      exercise: Array.isArray(exercise) ? exercise : [],
    });

    return res.status(201).json(healthData);
  } catch (error) {
    console.error('Add health data error:', error.message);
    return res.status(500).json({ message: 'Failed to save health data' });
  }
};

// @desc    Update health data
// @route   PUT /api/health/:id
// @access  Private
const updateHealthData = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid health record ID' });
    }

    const healthData = await HealthData.findById(req.params.id);

    if (!healthData) {
      return res.status(404).json({ message: 'Health record not found' });
    }

    if (!req.user) {
      return res.status(401).json({ message: 'User not found' });
    }

    if (healthData.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'User not authorized' });
    }

    const updates = {};
    if (req.body.date !== undefined) updates.date = req.body.date;
    if (req.body.caloriesConsumed !== undefined) updates.caloriesConsumed = toNonNegativeNumber(req.body.caloriesConsumed);
    if (req.body.stepsWalked !== undefined) updates.stepsWalked = toNonNegativeNumber(req.body.stepsWalked);
    if (req.body.waterIntake !== undefined) updates.waterIntake = toNonNegativeNumber(req.body.waterIntake);
    if (req.body.sleepHours !== undefined) updates.sleepHours = toNonNegativeNumber(req.body.sleepHours);
    if (req.body.heartRate !== undefined) updates.heartRate = toNonNegativeNumber(req.body.heartRate);
    if (req.body.pulseRate !== undefined) updates.pulseRate = toNonNegativeNumber(req.body.pulseRate);
    if (req.body.runCount !== undefined) updates.runCount = toNonNegativeNumber(req.body.runCount);
    if (Array.isArray(req.body.meals)) updates.meals = req.body.meals;
    if (Array.isArray(req.body.exercise)) updates.exercise = req.body.exercise;

    const updatedHealthData = await HealthData.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );

    return res.status(200).json(updatedHealthData);
  } catch (error) {
    console.error('Update health data error:', error.message);
    return res.status(500).json({ message: 'Failed to update health data' });
  }
};

// @desc    Delete health data
// @route   DELETE /api/health/:id
// @access  Private
const deleteHealthData = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid health record ID' });
    }

    const healthData = await HealthData.findById(req.params.id);

    if (!healthData) {
      return res.status(404).json({ message: 'Health record not found' });
    }

    if (!req.user) {
      return res.status(401).json({ message: 'User not found' });
    }

    if (healthData.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'User not authorized' });
    }

    await healthData.deleteOne();

    return res.status(200).json({ id: req.params.id });
  } catch (error) {
    console.error('Delete health data error:', error.message);
    return res.status(500).json({ message: 'Failed to delete health data' });
  }
};

module.exports = {
  getHealthData,
  addHealthData,
  updateHealthData,
  deleteHealthData,
};
