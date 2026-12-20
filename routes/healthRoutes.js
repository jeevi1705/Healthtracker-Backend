const express = require('express');
const router = express.Router();
const {
  getHealthData,
  addHealthData,
  updateHealthData,
  deleteHealthData,
} = require('../controllers/healthController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(protect, getHealthData).post(protect, addHealthData);
router.route('/:id').put(protect, updateHealthData).delete(protect, deleteHealthData);

module.exports = router;
