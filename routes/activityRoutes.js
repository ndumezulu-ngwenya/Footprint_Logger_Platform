const express = require('express');
const router = express.Router();
const { addActivity, getUserActivities, getCommunityAverage } = require('../controllers/activityController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect); // All activity routes are protected

router.route('/').get(getUserActivities).post(addActivity);
router.get('/average', getCommunityAverage);

module.exports = router;