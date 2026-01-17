const express = require('express');
const router = express.Router();
const { markAttendance, markBulkAttendance, getMyAttendance, getAttendanceReport } = require('../controllers/attendanceController');
const { protect, teacher } = require('../middleware/authMiddleware');

router.route('/').post(protect, teacher, markAttendance).get(protect, teacher, getAttendanceReport);
router.post('/bulk', protect, teacher, markBulkAttendance);
router.route('/my').get(protect, getMyAttendance);

module.exports = router;
