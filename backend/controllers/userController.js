const User = require('../models/User');
const Attendance = require('../models/Attendance');

// @desc    Get all students
// @route   GET /api/users/students
// @access  Private (Teacher)
const getStudents = async (req, res) => {
    try {
        const students = await User.find({ role: 'student' }).select('-password').sort({ studentId: 1 });
        res.json(students);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Get system stats for dashboard
// @route   GET /api/users/stats
// @access  Private (Teacher)
const getDashboardStats = async (req, res) => {
    try {
        const totalStudents = await User.countDocuments({ role: 'student' });

        // Get today's date range (00:00 to 23:59)
        const startOfDay = new Date();
        startOfDay.setHours(0, 0, 0, 0);
        const endOfDay = new Date();
        endOfDay.setHours(23, 59, 59, 999);

        const presentToday = await Attendance.countDocuments({
            date: { $gte: startOfDay, $lte: endOfDay },
            status: 'Present'
        });

        const absentToday = await Attendance.countDocuments({
            date: { $gte: startOfDay, $lte: endOfDay },
            status: 'Absent'
        });

        res.json({
            totalStudents,
            presentToday,
            absentToday
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
const updateUserProfile = async (req, res) => {
    const user = await User.findById(req.user._id);

    if (user) {
        // Validation
        if (req.body.phone && (req.body.phone.length !== 10 || !/^\d+$/.test(req.body.phone))) {
            res.status(400);
            throw new Error('Phone number must be exactly 10 digits');
        }

        if (req.body.password && req.body.password.length < 6) {
            res.status(400);
            throw new Error('Password must be at least 6 characters');
        }

        user.name = req.body.name || user.name;
        user.phone = req.body.phone || user.phone;
        // Email and Role are typically not editable by the user for security/integrity
        // user.email = req.body.email || user.email; 

        if (req.body.password) {
            user.password = req.body.password;
        }

        const updatedUser = await user.save();

        res.json({
            _id: updatedUser._id,
            name: updatedUser.name,
            email: updatedUser.email,
            role: updatedUser.role,
            phone: updatedUser.phone,
            studentId: updatedUser.studentId,
            course: updatedUser.course,
            token: req.headers.authorization.split(' ')[1] // Keep existing token or generate new if needed
        });
    } else {
        res.status(404);
        throw new Error('User not found');
    }
};

module.exports = { getStudents, getDashboardStats, updateUserProfile };
