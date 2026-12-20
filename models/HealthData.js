const mongoose = require('mongoose');

const healthDataSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    date: {
      type: Date,
      required: [true, 'Please add a date'],
      default: Date.now,
    },
    caloriesConsumed: {
      type: Number,
      default: 0,
    },
    stepsWalked: {
      type: Number,
      default: 0,
    },
    waterIntake: {
      type: Number,
      default: 0, // in ml
    },
    sleepHours: {
      type: Number,
      default: 0,
    },
    heartRate: {
      type: Number,
      default: 0, // in bpm
    },
    pulseRate: {
      type: Number,
      default: 0, // in bpm
    },
    runCount: {
      type: Number,
      default: 0, // number of runs
    },
    exercise: [
      {
        type: { type: String },
        duration: { type: Number }, // in minutes
        caloriesBurned: { type: Number },
      },
    ],
    meals: [
      {
        name: { type: String },
        calories: { type: Number },
        protein: { type: Number },
        carbs: { type: Number },
        fats: { type: Number },
      },
    ],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('HealthData', healthDataSchema);
